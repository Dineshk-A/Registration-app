const express = require('express');
const { Player, Admin } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const {
  validatePaymentVerification,
  validateAuctionApproval,
  validatePlayerUpdate,
  handleValidationErrors,
  rateLimiters
} = require('../middleware/validation');

const router = express.Router();

// Update payment verification status
router.patch('/players/:id/verify-payment',
  rateLimiters.admin,
  authenticateToken,
  validatePaymentVerification,
  handleValidationErrors,
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { id } = req.params;
      const { payment_verified } = req.body;

      const player = await Player.findByPk(id);
      if (!player) {
        return res.status(404).json({
          success: false,
          message: 'Player not found'
        });
      }

      // Update payment verification
      const updateData = {
        payment_verified,
        verified_by: payment_verified ? req.admin.id : null,
        verification_date: payment_verified ? new Date() : null
      };

      // If payment is being unverified, also remove auction approval
      if (!payment_verified) {
        updateData.approved_for_auction = false;
        updateData.approved_by = null;
        updateData.approval_date = null;
      }

      await player.update(updateData);

      res.json({
        success: true,
        message: `Payment ${payment_verified ? 'verified' : 'unverified'} successfully`,
        data: {
          id: player.id,
          payment_verified: player.payment_verified,
          approved_for_auction: player.approved_for_auction
        }
      });

    } catch (error) {
      console.error('Verify payment error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update payment verification'
      });
    }
  }
);

// Update auction approval status
router.patch('/players/:id/approve-auction', 
  authenticateToken,
  [
    body('approved_for_auction')
      .isBoolean()
      .withMessage('Approved for auction must be a boolean value')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { id } = req.params;
      const { approved_for_auction } = req.body;

      const player = await Player.findByPk(id);
      if (!player) {
        return res.status(404).json({
          success: false,
          message: 'Player not found'
        });
      }

      // Check if payment is verified before approving
      if (approved_for_auction && !player.payment_verified) {
        return res.status(400).json({
          success: false,
          message: 'Cannot approve for auction without payment verification'
        });
      }

      // Update auction approval
      const updateData = {
        approved_for_auction,
        approved_by: approved_for_auction ? req.admin.id : null,
        approval_date: approved_for_auction ? new Date() : null
      };

      await player.update(updateData);

      res.json({
        success: true,
        message: `Player ${approved_for_auction ? 'approved for' : 'removed from'} auction successfully`,
        data: {
          id: player.id,
          payment_verified: player.payment_verified,
          approved_for_auction: player.approved_for_auction
        }
      });

    } catch (error) {
      console.error('Approve auction error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update auction approval'
      });
    }
  }
);

// Update player details
router.patch('/players/:id', 
  authenticateToken,
  [
    body('full_name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Full name must be between 2 and 100 characters'),
    body('phone_number')
      .optional()
      .trim()
      .isLength({ min: 10, max: 15 })
      .isNumeric()
      .withMessage('Phone number must be 10-15 digits'),
    body('role')
      .optional()
      .isIn(['Batsman', 'Bowler', 'All-Rounder', 'Wicket Keeper'])
      .withMessage('Invalid role selected'),
    body('notes')
      .optional()
      .trim()
      .isLength({ max: 1000 })
      .withMessage('Notes must not exceed 1000 characters')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { id } = req.params;
      const { full_name, phone_number, role, notes } = req.body;

      const player = await Player.findByPk(id);
      if (!player) {
        return res.status(404).json({
          success: false,
          message: 'Player not found'
        });
      }

      // Check if phone number is unique (if being updated)
      if (phone_number && phone_number !== player.phone_number) {
        const existingPlayer = await Player.findOne({ 
          where: { phone_number },
          attributes: ['id']
        });
        
        if (existingPlayer) {
          return res.status(409).json({
            success: false,
            message: 'Phone number already exists'
          });
        }
      }

      // Update player
      const updateData = {};
      if (full_name !== undefined) updateData.full_name = full_name;
      if (phone_number !== undefined) updateData.phone_number = phone_number;
      if (role !== undefined) updateData.role = role;
      if (notes !== undefined) updateData.notes = notes;

      await player.update(updateData);

      res.json({
        success: true,
        message: 'Player updated successfully',
        data: player
      });

    } catch (error) {
      console.error('Update player error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update player'
      });
    }
  }
);

// Delete player
router.delete('/players/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const player = await Player.findByPk(id);
    if (!player) {
      return res.status(404).json({
        success: false,
        message: 'Player not found'
      });
    }

    // Delete associated files
    const fs = require('fs-extra');
    const path = require('path');
    const { uploadPath } = require('../middleware/upload');

    if (player.player_photo) {
      const photoPath = path.join(uploadPath, 'photos', player.player_photo);
      if (fs.existsSync(photoPath)) {
        fs.removeSync(photoPath);
      }
    }

    if (player.payment_screenshot) {
      const paymentPath = path.join(uploadPath, 'payments', player.payment_screenshot);
      if (fs.existsSync(paymentPath)) {
        fs.removeSync(paymentPath);
      }
    }

    // Delete player record
    await player.destroy();

    res.json({
      success: true,
      message: 'Player deleted successfully'
    });

  } catch (error) {
    console.error('Delete player error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete player'
    });
  }
});

// Get dashboard statistics
router.get('/dashboard/stats', authenticateToken, async (req, res) => {
  try {
    const totalPlayers = await Player.count();
    const verifiedPayments = await Player.count({ where: { payment_verified: true } });
    const approvedPlayers = await Player.count({ where: { approved_for_auction: true } });
    const pendingPayments = await Player.count({ 
      where: { 
        payment_screenshot: { [require('sequelize').Op.ne]: null },
        payment_verified: false 
      } 
    });

    const roleStats = await Player.findAll({
      attributes: [
        'role',
        [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'count']
      ],
      group: ['role']
    });

    res.json({
      success: true,
      data: {
        total_players: totalPlayers,
        verified_payments: verifiedPayments,
        approved_players: approvedPlayers,
        pending_payments: pendingPayments,
        role_distribution: roleStats.map(stat => ({
          role: stat.role,
          count: parseInt(stat.dataValues.count)
        }))
      }
    });

  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics'
    });
  }
});

module.exports = router;
