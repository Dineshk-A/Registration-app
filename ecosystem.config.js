module.exports = {
  apps: [{
    name: 'cricket-auction-api',
    script: 'server/index.js',
    instances: 'max',
    exec_mode: 'cluster',
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    env_development: {
      NODE_ENV: 'development',
      PORT: 5000
    },
    error_file: '/var/log/cricket-auction/error.log',
    out_file: '/var/log/cricket-auction/out.log',
    log_file: '/var/log/cricket-auction/combined.log',
    time: true,
    autorestart: true,
    max_restarts: 10,
    min_uptime: '10s',
    kill_timeout: 5000
  }],

  deploy: {
    production: {
      user: 'ubuntu',
      host: ['your-ec2-instance-ip'],
      ref: 'origin/main',
      repo: 'https://github.com/your-username/cricket-auction-portal.git',
      path: '/var/www/cricket-auction',
      'post-deploy': 'npm run install-all && cd client && npm run build && pm2 reload ecosystem.config.js --env production',
      'pre-setup': 'apt update && apt install git -y'
    }
  }
};
