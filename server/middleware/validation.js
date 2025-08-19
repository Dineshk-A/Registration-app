const { body, param, query, validationResult } = require('express-validator');

// Common validation rules
const commonValidations = {
  // Name validation
  name: body('full_name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),

  // Phone number validation
  phone: body('phone_number')
    .trim()
    .isLength({ min: 10, max: 15 })
    .withMessage('Phone number must be between 10 and 15 digits')
    .isNumeric()
    .withMessage('Phone number can only contain digits'),

  // Role validation
  role: body('role')
    .isIn(['Batsman', 'Bowler', 'All-Rounder', 'Wicket Keeper'])
    .withMessage('Invalid role selected'),

  // Email validation
  email: body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),

  // Password validation
  password: body('password')
    .isLength({ min: 6, max: 100 })
    .withMessage('Password must be between 6 and 100 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase letter, one uppercase letter, and one number'),

  // UUID validation
  uuid: param('id')
    .isUUID()
    .withMessage('Invalid ID format'),

  // Boolean validation
  boolean: (field) => body(field)
    .isBoolean()
    .withMessage(`${field} must be a boolean value`),

  // Pagination validation
  pagination: [
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100')
  ]
};

// Player registration validation
const validatePlayerRegistration = [
  commonValidations.name,
  commonValidations.phone,
  commonValidations.role
];

// Admin login validation
const validateAdminLogin = [
  commonValidations.email,
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
];

// Payment verification validation
const validatePaymentVerification = [
  commonValidations.uuid,
  commonValidations.boolean('payment_verified')
];

// Auction approval validation
const validateAuctionApproval = [
  commonValidations.uuid,
  commonValidations.boolean('approved_for_auction')
];

// Player update validation
const validatePlayerUpdate = [
  commonValidations.uuid,
  body('full_name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),
  body('phone_number')
    .optional()
    .trim()
    .isLength({ min: 10, max: 15 })
    .withMessage('Phone number must be between 10 and 15 digits')
    .isNumeric()
    .withMessage('Phone number can only contain digits'),
  body('role')
    .optional()
    .isIn(['Batsman', 'Bowler', 'All-Rounder', 'Wicket Keeper'])
    .withMessage('Invalid role selected'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Notes must not exceed 1000 characters')
];

// Query filters validation
const validatePlayerFilters = [
  ...commonValidations.pagination,
  query('role')
    .optional()
    .isIn(['Batsman', 'Bowler', 'All-Rounder', 'Wicket Keeper'])
    .withMessage('Invalid role filter'),
  query('payment_status')
    .optional()
    .isIn(['verified', 'pending', 'none'])
    .withMessage('Invalid payment status filter'),
  query('approved')
    .optional()
    .isIn(['true', 'false'])
    .withMessage('Invalid approval filter')
];

// Sanitization middleware
const sanitizeInput = (req, res, next) => {
  // Remove any potential XSS attempts
  const sanitizeString = (str) => {
    if (typeof str !== 'string') return str;
    return str
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<[^>]*>/g, '')
      .trim();
  };

  // Sanitize body
  if (req.body) {
    Object.keys(req.body).forEach(key => {
      if (typeof req.body[key] === 'string') {
        req.body[key] = sanitizeString(req.body[key]);
      }
    });
  }

  // Sanitize query parameters
  if (req.query) {
    Object.keys(req.query).forEach(key => {
      if (typeof req.query[key] === 'string') {
        req.query[key] = sanitizeString(req.query[key]);
      }
    });
  }

  next();
};

// Error handling middleware for validation
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(error => ({
        field: error.param,
        message: error.msg,
        value: error.value
      }))
    });
  }
  
  next();
};

// Rate limiting for sensitive operations
const createRateLimiter = (windowMs, max, message) => {
  const rateLimit = require('express-rate-limit');
  
  return rateLimit({
    windowMs,
    max,
    message: {
      success: false,
      message: message || 'Too many requests, please try again later'
    },
    standardHeaders: true,
    legacyHeaders: false
  });
};

// Specific rate limiters
const rateLimiters = {
  // Login attempts - 5 attempts per 15 minutes
  login: createRateLimiter(15 * 60 * 1000, 5, 'Too many login attempts, please try again in 15 minutes'),
  
  // Registration - 3 attempts per hour
  registration: createRateLimiter(60 * 60 * 1000, 3, 'Too many registration attempts, please try again in 1 hour'),
  
  // File uploads - 10 uploads per hour
  upload: createRateLimiter(60 * 60 * 1000, 10, 'Too many file uploads, please try again in 1 hour'),
  
  // Admin operations - 100 requests per 15 minutes
  admin: createRateLimiter(15 * 60 * 1000, 100, 'Too many admin requests, please slow down')
};

module.exports = {
  // Validation rules
  validatePlayerRegistration,
  validateAdminLogin,
  validatePaymentVerification,
  validateAuctionApproval,
  validatePlayerUpdate,
  validatePlayerFilters,
  
  // Middleware
  sanitizeInput,
  handleValidationErrors,
  
  // Rate limiters
  rateLimiters,
  
  // Common validations for reuse
  commonValidations
};
