const { sequelize } = require('../config/database');
const Admin = require('./Admin');
const Player = require('./Player');

// Define associations
Admin.hasMany(Player, { 
  foreignKey: 'verified_by', 
  as: 'verified_players' 
});

Admin.hasMany(Player, { 
  foreignKey: 'approved_by', 
  as: 'approved_players' 
});

Player.belongsTo(Admin, { 
  foreignKey: 'verified_by', 
  as: 'verifier' 
});

Player.belongsTo(Admin, { 
  foreignKey: 'approved_by', 
  as: 'approver' 
});

// Sync database
const syncDatabase = async (force = false) => {
  try {
    await sequelize.sync({ force });
    console.log('✅ Database synchronized successfully.');
    
    // Create default admin if not exists
    const adminExists = await Admin.findOne({ where: { email: process.env.ADMIN_EMAIL || 'admin@cricketauction.com' } });
    
    if (!adminExists) {
      await Admin.create({
        email: process.env.ADMIN_EMAIL || 'admin@cricketauction.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
        name: 'Super Admin',
        role: 'super_admin'
      });
      console.log('✅ Default admin created successfully.');
    }
  } catch (error) {
    console.error('❌ Error synchronizing database:', error);
  }
};

module.exports = {
  sequelize,
  Admin,
  Player,
  syncDatabase
};
