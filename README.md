# Family Memories Vault

A modern, secure platform for families to store, organize, and share their precious memories. Built with React, TypeScript, MongoDB, and Express.js.

## Features

- 🔐 **Secure Authentication** - JWT-based authentication with MongoDB
- 📸 **Photo Storage** - Upload and organize family photos by events
- 👨‍👩‍👧‍👦 **Family Access** - One account for the entire family
- 📁 **Event Organization** - Categorize photos by weddings, birthdays, anniversaries, festivals, and more
- 💾 **Storage Management** - Purchase and manage storage space
- 🎨 **Modern UI** - Beautiful, responsive interface with animations
- 📱 **Responsive Design** - Works on all devices

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development
- **shadcn-ui** for beautiful components
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Sonner** for toast notifications

### Backend
- **Express.js** REST API
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Multer** for file uploads
- **bcryptjs** for password hashing

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd family-memories-vault
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

4. **Configure environment variables**

   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/family-memories-vault
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   UPLOAD_DIR=./uploads
   ```

   Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start MongoDB**
   
   Make sure MongoDB is running. For local development:
   ```bash
   # If using MongoDB locally
   mongod
   ```

6. **Start the backend server**
   ```bash
   cd server
   npm run dev
   ```

7. **Start the frontend development server**
   ```bash
   # From the root directory
   npm run dev
   ```

8. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## Project Structure

```
family-memories-vault/
├── public/               # Static assets
├── src/
│   ├── components/       # React components (Navbar, Footer, UI components)
│   │   ├── ui/          # shadcn/ui components
│   │   └── ...
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # API client and utilities
│   ├── pages/            # Page components
│   └── ...
├── server/
│   ├── models/           # MongoDB models (User, Photo, StoragePurchase)
│   ├── routes/           # API routes (auth, photos, storage)
│   ├── middleware/      # Express middleware (authentication)
│   ├── uploads/         # Uploaded photo files
│   └── server.js         # Server entry point
├── .env                  # Frontend environment variables
├── server/.env           # Backend environment variables
└── ...
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info
- `PUT /api/auth/profile` - Update user profile and family members

### Storage
- `GET /api/storage/profile` - Get user storage profile
- `POST /api/storage/purchase` - Purchase storage

### Photos
- `POST /api/photos/upload` - Upload photos
- `GET /api/photos` - Get all user photos
- `GET /api/photos/:photoId/file` - Download photo file
- `DELETE /api/photos/:photoId` - Delete a single photo
- `DELETE /api/photos` - Delete multiple photos (bulk)

## Features Overview

### Pages
- **Landing Page** - Beautiful homepage with feature highlights
- **About Us** - Information about the platform
- **Register/Login** - User authentication
- **Dashboard** - Storage overview and quick actions
- **Profile** - Manage personal information and family members
- **Upload** - Upload photos with event categorization
- **Gallery** - Browse, download, and delete photos by category

### Components
- **Navbar** - Responsive navigation with authentication state
- **Footer** - Site footer with links and contact information

## Development

### Frontend Development
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend Development
```bash
cd server
npm run dev      # Start with auto-reload
npm start        # Start production server
```

## Deployment

### Frontend
The frontend can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Backend
The backend can be deployed to:
- Heroku
- Railway
- DigitalOcean
- AWS EC2
- Any Node.js hosting service

**Important**: Make sure to:
1. Set environment variables in your hosting platform
2. Update `VITE_API_URL` in frontend to point to your backend URL
3. Configure MongoDB (use MongoDB Atlas for cloud hosting)
4. Set up file storage (consider using cloud storage like AWS S3 for production)

## License

This project is private and proprietary.

## Support

For issues and questions, please contact the development team.
