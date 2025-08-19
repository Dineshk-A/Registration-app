# Cricket Auction Portal - EC2 Deployment Guide

This guide provides step-by-step instructions for deploying the Cricket Auction Portal on an AWS EC2 instance.

## Prerequisites

- AWS EC2 instance (Ubuntu 20.04 LTS or later)
- SSH access to the EC2 instance
- Domain name (optional, but recommended)

## EC2 Instance Requirements

### Minimum Specifications
- **Instance Type**: t3.small or larger
- **Storage**: 20GB EBS volume
- **Memory**: 2GB RAM minimum
- **vCPUs**: 2 vCPUs minimum

### Security Group Configuration
Open the following ports in your EC2 security group:
- **Port 22**: SSH access
- **Port 80**: HTTP traffic
- **Port 443**: HTTPS traffic (if using SSL)

## Deployment Steps

### 1. Connect to Your EC2 Instance

```bash
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

### 2. Update System Packages

```bash
sudo apt update && sudo apt upgrade -y
```

### 3. Clone the Repository

```bash
git clone https://github.com/your-username/cricket-auction-portal.git
cd cricket-auction-portal
```

### 4. Run the Deployment Script

```bash
chmod +x deploy.sh
./deploy.sh
```

The deployment script will automatically:
- Install Node.js, PostgreSQL, Nginx, and PM2
- Set up the database
- Install application dependencies
- Build the React frontend
- Configure Nginx as a reverse proxy
- Start the application with PM2
- Set up automatic backups

### 5. Post-Deployment Configuration

#### Update Environment Variables
Edit the environment file with your specific configuration:

```bash
nano /var/www/cricket-auction/server/.env
```

Important variables to update:
- `JWT_SECRET`: Generate a strong secret key
- `ADMIN_EMAIL`: Your admin email
- `ADMIN_PASSWORD`: Change the default password
- `FRONTEND_URL`: Your domain or EC2 public IP

#### Restart the Application
```bash
pm2 restart cricket-auction-api
```

## Application URLs

After successful deployment:
- **Main Application**: `http://your-ec2-public-ip`
- **Admin Panel**: `http://your-ec2-public-ip/admin/login`

## Default Admin Credentials

- **Email**: admin@cricketauction.com
- **Password**: admin123

⚠️ **Important**: Change these credentials immediately after first login!

## File Storage

All uploaded files are stored locally on the EC2 instance:
- **Player Photos**: `/var/www/uploads/photos/`
- **Payment Screenshots**: `/var/www/uploads/payments/`

## Database

- **Database Name**: cricket_auction
- **Username**: cricket_user
- **Password**: cricket_password (change in production)

## Management Commands

### PM2 Process Management
```bash
# View application status
pm2 status

# View logs
pm2 logs cricket-auction-api

# Restart application
pm2 restart cricket-auction-api

# Stop application
pm2 stop cricket-auction-api

# Monitor application
pm2 monit
```

### Nginx Management
```bash
# Check Nginx status
sudo systemctl status nginx

# Restart Nginx
sudo systemctl restart nginx

# Test Nginx configuration
sudo nginx -t

# View Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Database Management
```bash
# Connect to PostgreSQL
sudo -u postgres psql cricket_auction

# Backup database
sudo -u postgres pg_dump cricket_auction > backup.sql

# Restore database
sudo -u postgres psql cricket_auction < backup.sql
```

## Backup and Maintenance

### Automatic Backups
The deployment script sets up automatic daily backups at 2 AM:
- Database backups: `/var/backups/cricket-auction/`
- File uploads backup: `/var/backups/cricket-auction/`

### Manual Backup
```bash
/usr/local/bin/cricket-auction-backup
```

### Log Files
Application logs are stored in:
- **Application Logs**: `/var/log/cricket-auction/`
- **Nginx Logs**: `/var/log/nginx/`

## SSL Certificate (Optional)

To enable HTTPS with Let's Encrypt:

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal is set up automatically
```

## Monitoring and Alerts

### System Monitoring
```bash
# Check disk usage
df -h

# Check memory usage
free -h

# Check CPU usage
top

# Check application processes
pm2 status
```

### Application Health Check
The application provides a health check endpoint:
```
GET http://your-ec2-public-ip/api/health
```

## Troubleshooting

### Common Issues

1. **Application not starting**
   ```bash
   pm2 logs cricket-auction-api
   ```

2. **Database connection issues**
   ```bash
   sudo systemctl status postgresql
   sudo -u postgres psql -c "\l"
   ```

3. **File upload issues**
   ```bash
   ls -la /var/www/uploads/
   sudo chown -R ubuntu:ubuntu /var/www/uploads/
   ```

4. **Nginx configuration issues**
   ```bash
   sudo nginx -t
   sudo systemctl status nginx
   ```

### Performance Optimization

1. **Enable Gzip compression** (already configured in Nginx)
2. **Optimize database queries**
3. **Monitor memory usage**
4. **Set up CloudWatch monitoring** (AWS)

## Security Considerations

1. **Change default passwords**
2. **Update JWT secret**
3. **Enable firewall** (UFW is configured automatically)
4. **Regular security updates**
5. **Monitor access logs**
6. **Use HTTPS in production**

## Scaling Considerations

For high traffic scenarios:
1. **Use Application Load Balancer**
2. **Set up RDS for database**
3. **Use S3 for file storage**
4. **Implement Redis for caching**
5. **Use CloudFront CDN**

## Support

For issues and support:
- Check application logs: `pm2 logs cricket-auction-api`
- Review Nginx logs: `sudo tail -f /var/log/nginx/error.log`
- Monitor system resources: `htop` or `pm2 monit`

## Updates and Maintenance

To update the application:
```bash
cd /var/www/cricket-auction
git pull origin main
npm run install-all
cd client && npm run build && cd ..
pm2 restart cricket-auction-api
```

Remember to backup before any major updates!
