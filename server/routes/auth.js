const express = require('express');
const { Admin } = require('../models');
const { generateToken } = require('../middleware/auth');
const {
  validateAdminLogin,
  handleValidationErrors,
  rateLimiters
} = require('../middleware/validation');

const router = express.Router();

// Admin login
router.post('/login',
  rateLimiters.login,
  validateAdminLogin,
  handleValidationErrors,
  async (req, res) => {
  try {

    const { email, password } = req.body;

    // Find admin by email
    const admin = await Admin.findByEmail(email);
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isPasswordValid = await admin.checkPassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Update last login
    await admin.update({ last_login: new Date() });

    // Generate token
    const token = generateToken(admin.id);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        admin: {
          id: admin.id,
          email: admin.email,
          name: admin.name,
          role: admin.role
        }
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Verify token endpoint
router.get('/verify', async (req, res) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'No token provided'
    });
  }

  try {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const admin = await Admin.findByPk(decoded.adminId);
    if (!admin || !admin.is_active) {
      return res.status(403).json({
        success: false,
        message: 'Invalid admin account'
      });
    }

    res.json({
      success: true,
      data: {
        admin: {
          id: admin.id,
          email: admin.email,
          name: admin.name,
          role: admin.role
        }
      }
    });

  } catch (error) {
    res.status(403).json({
      success: false,
      message: 'Invalid token'
    });
  }
});

module.exports = router;
