# Cricket Auction Registration Portal

A full-stack web application for managing cricket player registrations and auction processes.

## Features

### User Registration
- Player registration form with photo upload
- Optional payment screenshot upload
- QR code for payment processing
- Role selection (Batsman, Bowler, All-Rounder, Wicket Keeper)
- Phone number uniqueness validation

### Admin Panel
- Secure admin login
- View all player registrations
- Image preview with modal enlargement
- Payment verification controls
- Auction approval management
- Player record editing and deletion

### Additional Pages
- Homepage with event information
- Player pool display (approved players)
- Rules & regulations
- Icon players showcase
- Teams allocation

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Axios for API calls
- React Hook Form for form handling
- React Modal for image previews
- React Toastify for notifications

### Backend
- Node.js with Express
- PostgreSQL database
- Sequelize ORM
- JWT authentication
- Multer for file uploads
- Bcrypt for password hashing
- Helmet for security headers

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install-all
   ```

3. Set up environment variables:
   ```bash
   cp server/.env.example server/.env
   # Edit server/.env with your configuration
   ```

4. Set up PostgreSQL database
5. Run the application:
   ```bash
   npm run dev
   ```

## Deployment

Designed for deployment on AWS EC2 with local file storage.

## File Storage

All uploaded files are stored locally on the server:
- Player photos: `/uploads/photos/`
- Payment screenshots: `/uploads/payments/`

## Security Features

- Admin authentication required
- File type validation
- File size limits
- Input sanitization
- Rate limiting
- CORS protection
