const fs = require('fs-extra');
const path = require('path');

// Ensure upload directories exist
const createUploadDirectories = () => {
  const uploadPath = process.env.UPLOAD_PATH || './uploads';
  const photosPath = path.join(uploadPath, 'photos');
  const paymentsPath = path.join(uploadPath, 'payments');

  try {
    fs.ensureDirSync(photosPath);
    fs.ensureDirSync(paymentsPath);
    console.log('✅ Upload directories created successfully');
  } catch (error) {
    console.error('❌ Error creating upload directories:', error);
  }
};

// Clean up orphaned files (files not referenced in database)
const cleanupOrphanedFiles = async () => {
  try {
    const { Player } = require('../models');
    const uploadPath = process.env.UPLOAD_PATH || './uploads';
    
    // Get all files in photos directory
    const photosDir = path.join(uploadPath, 'photos');
    const paymentsDir = path.join(uploadPath, 'payments');
    
    if (fs.existsSync(photosDir)) {
      const photoFiles = fs.readdirSync(photosDir);
      const players = await Player.findAll({ attributes: ['player_photo', 'payment_screenshot'] });
      
      const referencedPhotos = players.map(p => p.player_photo).filter(Boolean);
      const referencedPayments = players.map(p => p.payment_screenshot).filter(Boolean);
      
      // Remove orphaned photo files
      photoFiles.forEach(file => {
        if (!referencedPhotos.includes(file)) {
          const filePath = path.join(photosDir, file);
          fs.removeSync(filePath);
          console.log(`Removed orphaned photo file: ${file}`);
        }
      });
      
      // Remove orphaned payment files
      if (fs.existsSync(paymentsDir)) {
        const paymentFiles = fs.readdirSync(paymentsDir);
        paymentFiles.forEach(file => {
          if (!referencedPayments.includes(file)) {
            const filePath = path.join(paymentsDir, file);
            fs.removeSync(filePath);
            console.log(`Removed orphaned payment file: ${file}`);
          }
        });
      }
    }
  } catch (error) {
    console.error('Error during file cleanup:', error);
  }
};

// Validate file type and size
const validateFile = (file, maxSize = 5 * 1024 * 1024) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  
  if (!allowedTypes.includes(file.mimetype)) {
    return { valid: false, error: 'Only JPEG, JPG, and PNG files are allowed' };
  }
  
  if (file.size > maxSize) {
    return { valid: false, error: `File size must be less than ${maxSize / (1024 * 1024)}MB` };
  }
  
  return { valid: true };
};

// Get file stats
const getFileStats = () => {
  try {
    const uploadPath = process.env.UPLOAD_PATH || './uploads';
    const photosDir = path.join(uploadPath, 'photos');
    const paymentsDir = path.join(uploadPath, 'payments');
    
    let totalFiles = 0;
    let totalSize = 0;
    
    if (fs.existsSync(photosDir)) {
      const photoFiles = fs.readdirSync(photosDir);
      totalFiles += photoFiles.length;
      
      photoFiles.forEach(file => {
        const filePath = path.join(photosDir, file);
        const stats = fs.statSync(filePath);
        totalSize += stats.size;
      });
    }
    
    if (fs.existsSync(paymentsDir)) {
      const paymentFiles = fs.readdirSync(paymentsDir);
      totalFiles += paymentFiles.length;
      
      paymentFiles.forEach(file => {
        const filePath = path.join(paymentsDir, file);
        const stats = fs.statSync(filePath);
        totalSize += stats.size;
      });
    }
    
    return {
      totalFiles,
      totalSize,
      totalSizeMB: Math.round(totalSize / (1024 * 1024) * 100) / 100
    };
  } catch (error) {
    console.error('Error getting file stats:', error);
    return { totalFiles: 0, totalSize: 0, totalSizeMB: 0 };
  }
};

// Delete file safely
const deleteFile = (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.removeSync(filePath);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error deleting file:', error);
    return false;
  }
};

// Create backup of files
const createBackup = async () => {
  try {
    const uploadPath = process.env.UPLOAD_PATH || './uploads';
    const backupPath = path.join(uploadPath, 'backups', new Date().toISOString().split('T')[0]);
    
    if (fs.existsSync(uploadPath)) {
      fs.copySync(uploadPath, backupPath, {
        filter: (src) => !src.includes('backups') // Don't backup the backup folder
      });
      console.log(`✅ Backup created at: ${backupPath}`);
      return backupPath;
    }
  } catch (error) {
    console.error('❌ Error creating backup:', error);
    return null;
  }
};

module.exports = {
  createUploadDirectories,
  cleanupOrphanedFiles,
  validateFile,
  getFileStats,
  deleteFile,
  createBackup
};
