const express = require('express');
const { Player, Admin } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const { upload, handleUploadError } = require('../middleware/upload');
const {
  validatePlayerRegistration,
  validatePlayerFilters,
  handleValidationErrors,
  rateLimiters
} = require('../middleware/validation');
const path = require('path');
const fs = require('fs-extra');

const router = express.Router();

// Player registration (public route)
router.post('/register',
  rateLimiters.registration,
  upload.fields([
    { name: 'player_photo', maxCount: 1 },
    { name: 'payment_screenshot', maxCount: 1 }
  ]),
  validatePlayerRegistration,
  handleValidationErrors,
  async (req, res) => {
    try {

      // Check if player photo is uploaded (required)
      if (!req.files || !req.files.player_photo) {
        return res.status(400).json({
          success: false,
          message: 'Player photo is required'
        });
      }

      const { full_name, phone_number, role } = req.body;

      // Check if phone number already exists
      const existingPlayer = await Player.findOne({ where: { phone_number } });
      if (existingPlayer) {
        // Clean up uploaded files
        if (req.files) {
          Object.values(req.files).flat().forEach(file => {
            fs.removeSync(file.path);
          });
        }
        return res.status(409).json({
          success: false,
          message: 'Phone number already registered'
        });
      }

      // Prepare player data
      const playerData = {
        full_name,
        phone_number,
        role,
        player_photo: req.files.player_photo[0].filename
      };

      // Add payment screenshot if uploaded
      if (req.files.payment_screenshot) {
        playerData.payment_screenshot = req.files.payment_screenshot[0].filename;
      }

      // Create player record
      const player = await Player.create(playerData);

      res.status(201).json({
        success: true,
        message: 'Registration successful',
        data: {
          id: player.id,
          full_name: player.full_name,
          phone_number: player.phone_number,
          role: player.role,
          registration_date: player.registration_date,
          payment_status: player.getPaymentStatus()
        }
      });

    } catch (error) {
      console.error('Registration error:', error);
      
      // Clean up uploaded files on error
      if (req.files) {
        Object.values(req.files).flat().forEach(file => {
          fs.removeSync(file.path);
        });
      }

      res.status(500).json({
        success: false,
        message: 'Registration failed. Please try again.'
      });
    }
  },
  handleUploadError
);

// Get all players (admin only)
router.get('/', authenticateToken, validatePlayerFilters, handleValidationErrors, async (req, res) => {
  try {
    const { page = 1, limit = 10, role, payment_status, approved } = req.query;

    const offset = (page - 1) * limit;
    const where = {};

    // Apply filters
    if (role) where.role = role;
    if (payment_status === 'verified') where.payment_verified = true;
    if (payment_status === 'pending') where.payment_screenshot = { [require('sequelize').Op.ne]: null };
    if (payment_status === 'none') where.payment_screenshot = null;
    if (approved !== undefined) where.approved_for_auction = approved === 'true';

    const { count, rows: players } = await Player.findAndCountAll({
      where,
      include: [
        { model: Admin, as: 'verifier', attributes: ['name'] },
        { model: Admin, as: 'approver', attributes: ['name'] }
      ],
      order: [['registration_date', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    const playersWithStatus = players.map(player => ({
      ...player.toJSON(),
      payment_status: player.getPaymentStatus(),
      can_be_approved: player.canBeApproved()
    }));

    res.json({
      success: true,
      data: {
        players: playersWithStatus,
        pagination: {
          current_page: parseInt(page),
          total_pages: Math.ceil(count / limit),
          total_count: count,
          per_page: parseInt(limit)
        }
      }
    });

  } catch (error) {
    console.error('Get players error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch players'
    });
  }
});

// Get approved players for auction (public route)
router.get('/approved', async (req, res) => {
  try {
    const players = await Player.findAll({
      where: { approved_for_auction: true },
      attributes: ['id', 'full_name', 'role', 'player_photo', 'registration_date'],
      order: [['full_name', 'ASC']]
    });

    res.json({
      success: true,
      data: { players }
    });

  } catch (error) {
    console.error('Get approved players error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch approved players'
    });
  }
});

// Get single player (admin only)
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const player = await Player.findByPk(req.params.id, {
      include: [
        { model: Admin, as: 'verifier', attributes: ['name'] },
        { model: Admin, as: 'approver', attributes: ['name'] }
      ]
    });

    if (!player) {
      return res.status(404).json({
        success: false,
        message: 'Player not found'
      });
    }

    res.json({
      success: true,
      data: {
        ...player.toJSON(),
        payment_status: player.getPaymentStatus(),
        can_be_approved: player.canBeApproved()
      }
    });

  } catch (error) {
    console.error('Get player error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch player'
    });
  }
});

module.exports = router;
