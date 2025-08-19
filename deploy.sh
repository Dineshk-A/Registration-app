#!/bin/bash

# Cricket Auction Portal Deployment Script for EC2
# This script sets up the application on an EC2 instance

set -e  # Exit on any error

echo "🚀 Starting Cricket Auction Portal Deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running as root
if [ "$EUID" -eq 0 ]; then
    print_error "Please don't run this script as root"
    exit 1
fi

# Update system packages
print_status "Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install Node.js 18.x
print_status "Installing Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
print_status "Installing PostgreSQL..."
sudo apt-get install -y postgresql postgresql-contrib

# Install PM2 globally
print_status "Installing PM2..."
sudo npm install -g pm2

# Install Nginx
print_status "Installing Nginx..."
sudo apt-get install -y nginx

# Create application directory
APP_DIR="/var/www/cricket-auction"
print_status "Creating application directory at $APP_DIR..."
sudo mkdir -p $APP_DIR
sudo chown $USER:$USER $APP_DIR

# Clone or copy application files (assuming files are already present)
print_status "Setting up application files..."
cp -r . $APP_DIR/
cd $APP_DIR

# Install dependencies
print_status "Installing application dependencies..."
npm run install-all

# Create uploads directory
print_status "Creating uploads directory..."
sudo mkdir -p /var/www/uploads/photos
sudo mkdir -p /var/www/uploads/payments
sudo chown -R $USER:$USER /var/www/uploads
sudo chmod -R 755 /var/www/uploads

# Setup PostgreSQL database
print_status "Setting up PostgreSQL database..."
sudo -u postgres psql -c "CREATE DATABASE cricket_auction;"
sudo -u postgres psql -c "CREATE USER cricket_user WITH PASSWORD 'cricket_password';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE cricket_auction TO cricket_user;"

# Create environment file
print_status "Creating environment configuration..."
cat > server/.env << EOF
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=cricket_auction
DB_USER=cricket_user
DB_PASSWORD=cricket_password

# JWT Secret (change this in production)
JWT_SECRET=$(openssl rand -base64 32)

# Admin Credentials
ADMIN_EMAIL=admin@cricketauction.com
ADMIN_PASSWORD=admin123

# Server Configuration
PORT=5000
NODE_ENV=production

# File Upload Configuration
UPLOAD_PATH=/var/www/uploads
MAX_FILE_SIZE=5242880

# Frontend URL
FRONTEND_URL=http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)
EOF

# Build React application
print_status "Building React application..."
cd client && npm run build && cd ..

# Create PM2 ecosystem file
print_status "Creating PM2 configuration..."
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'cricket-auction-api',
    script: 'server/index.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    error_file: '/var/log/cricket-auction/error.log',
    out_file: '/var/log/cricket-auction/out.log',
    log_file: '/var/log/cricket-auction/combined.log',
    time: true
  }]
};
EOF

# Create log directory
sudo mkdir -p /var/log/cricket-auction
sudo chown $USER:$USER /var/log/cricket-auction

# Configure Nginx
print_status "Configuring Nginx..."
sudo tee /etc/nginx/sites-available/cricket-auction << EOF
server {
    listen 80;
    server_name _;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;

    # Serve React app
    location / {
        root $APP_DIR/client/build;
        index index.html index.htm;
        try_files \$uri \$uri/ /index.html;
    }

    # API routes
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    # Serve uploaded files
    location /uploads {
        alias /var/www/uploads;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private must-revalidate auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript;

    # File upload size limit
    client_max_body_size 10M;
}
EOF

# Enable Nginx site
sudo ln -sf /etc/nginx/sites-available/cricket-auction /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# Start services
print_status "Starting services..."

# Start PM2 application
pm2 start ecosystem.config.js
pm2 save
pm2 startup

# Restart Nginx
sudo systemctl restart nginx
sudo systemctl enable nginx

# Setup firewall
print_status "Configuring firewall..."
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw --force enable

# Create backup script
print_status "Creating backup script..."
sudo tee /usr/local/bin/cricket-auction-backup << 'EOF'
#!/bin/bash
BACKUP_DIR="/var/backups/cricket-auction"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR

# Backup database
sudo -u postgres pg_dump cricket_auction > $BACKUP_DIR/db_backup_$DATE.sql

# Backup uploads
tar -czf $BACKUP_DIR/uploads_backup_$DATE.tar.gz -C /var/www uploads/

# Keep only last 7 days of backups
find $BACKUP_DIR -name "*.sql" -mtime +7 -delete
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete

echo "Backup completed: $DATE"
EOF

sudo chmod +x /usr/local/bin/cricket-auction-backup

# Setup daily backup cron job
print_status "Setting up daily backups..."
(crontab -l 2>/dev/null; echo "0 2 * * * /usr/local/bin/cricket-auction-backup") | crontab -

# Display deployment information
print_status "Deployment completed successfully! 🎉"
echo ""
echo "📋 Deployment Summary:"
echo "====================="
echo "Application URL: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)"
echo "Admin Panel: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)/admin/login"
echo "Admin Email: admin@cricketauction.com"
echo "Admin Password: admin123"
echo ""
echo "📁 Important Paths:"
echo "Application: $APP_DIR"
echo "Uploads: /var/www/uploads"
echo "Logs: /var/log/cricket-auction"
echo "Backups: /var/backups/cricket-auction"
echo ""
echo "🔧 Management Commands:"
echo "View logs: pm2 logs cricket-auction-api"
echo "Restart app: pm2 restart cricket-auction-api"
echo "Check status: pm2 status"
echo "Manual backup: /usr/local/bin/cricket-auction-backup"
echo ""
print_warning "Please change the default admin password after first login!"
print_warning "Update the JWT_SECRET in server/.env for production security!"

echo ""
print_status "🚀 Cricket Auction Portal is now live!"
