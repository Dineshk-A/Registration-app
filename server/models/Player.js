const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Player = sequelize.define('Player', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  full_name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [2, 100],
      notEmpty: true
    }
  },
  phone_number: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      len: [10, 15],
      isNumeric: true
    }
  },
  role: {
    type: DataTypes.ENUM('Batsman', 'Bowler', 'All-Rounder', 'Wicket Keeper'),
    allowNull: false
  },
  player_photo: {
    type: DataTypes.STRING,
    allowNull: false,
    comment: 'Path to uploaded player photo'
  },
  payment_screenshot: {
    type: DataTypes.STRING,
    allowNull: true,
    comment: 'Path to uploaded payment screenshot (optional)'
  },
  payment_verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: 'Admin verification of payment'
  },
  approved_for_auction: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: 'Admin approval for auction participation'
  },
  registration_date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  verified_by: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'admins',
      key: 'id'
    },
    comment: 'Admin who verified the payment'
  },
  approved_by: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'admins',
      key: 'id'
    },
    comment: 'Admin who approved for auction'
  },
  verification_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  approval_date: {
    type: DataTypes.DATE,
    allowNull: true
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
    comment: 'Admin notes about the player'
  }
}, {
  tableName: 'players',
  indexes: [
    {
      unique: true,
      fields: ['phone_number']
    },
    {
      fields: ['role']
    },
    {
      fields: ['payment_verified']
    },
    {
      fields: ['approved_for_auction']
    },
    {
      fields: ['registration_date']
    }
  ]
});

// Instance methods
Player.prototype.getPaymentStatus = function() {
  if (this.payment_verified) return 'verified';
  if (this.payment_screenshot) return 'pending';
  return 'none';
};

Player.prototype.canBeApproved = function() {
  return this.payment_verified;
};

module.exports = Player;
