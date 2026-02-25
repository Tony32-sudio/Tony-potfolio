# 🚀 Elite Full-Stack Developer Portfolio

A production-ready full-stack Developer Portfolio Website with a secure Admin Dashboard and Real-Time Chat System.

## ✨ Features

### Frontend
- **Modern Design**: Dark theme with glassmorphism, neon accents, and smooth animations
- **Responsive**: Fully responsive for all devices
- **Smooth Animations**: Powered by Framer Motion
- **Real-time Chat**: Socket.io powered chat widget

### Backend
- **RESTful API**: Node.js + Express
- **MongoDB Database**: With Mongoose ODM
- **JWT Authentication**: Secure token-based auth
- **Real-time Chat**: Socket.io integration

### Admin Dashboard
- Secure login
- Manage Skills (CRUD)
- Manage Projects (CRUD)
- Manage Achievements (CRUD)
- View & manage messages

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, Framer Motion
- **Backend**: Node.js, Express
- **Database**: MongoDB, Mongoose
- **Real-time**: Socket.io
- **Authentication**: JWT, bcrypt

## 📦 Installation

1. **Clone the repository**
```bash
cd portfolio
```

2. **Install dependencies**
```bash
npm run install-all
```

3. **Set up environment variables**

Create `.env` in root:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
CLIENT_URL=https://localhost:3000
```

4. **Seed the database** (optional - creates sample data)
```bash
npm run seed
```

5. **Start development servers**
```bash
npm run dev
```

## 🌐 Access

- **Frontend**: https://localhost:3000
- **Backend API**: https://localhost:5000/api
- **Admin Dashboard**: https://localhost:3000/admin
- **Admin Login**: https://localhost:3000/admin/login

## 👤 Default Admin Credentials

After running the seed script:
- **Email**: admin@example.com
- **Password**: admin123

## 📁 Project Structure

```
portfolio/
├── client/                 # Next.js frontend
│   ├── components/        # React components
│   ├── pages/            # Next.js pages
│   ├── styles/           # Global styles
│   └── utils/            # API utilities
├── server/               # Express backend
│   ├── config/           # Database config
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Express middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   └── server.js         # Server entry point
├── uploads/              # File uploads
├── package.json
└── README.md
```

## 🔐 API Endpoints

### Auth
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current admin

### Skills
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create skill (admin)
- `PUT /api/skills/:id` - Update skill (admin)
- `DELETE /api/skills/:id` - Delete skill (admin)

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Achievements
- `GET /api/achievements` - Get all achievements
- `POST /api/achievements` - Create achievement (admin)
- `PUT /api/achievements/:id` - Update achievement (admin)
- `DELETE /api/achievements/:id` - Delete achievement (admin)

### Messages
- `GET /api/messages` - Get all messages (admin)
- `POST /api/messages` - Send message
- `PUT /api/messages/:id/reply` - Reply to message (admin)
- `DELETE /api/messages/:id` - Delete message (admin)

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
vercel deploy
```

### Backend (Render/Railway)
```bash
npm run build
```

### Database (MongoDB Atlas)
Create a free cluster on MongoDB Atlas and update MONGODB_URI

## 📝 License

MIT License - feel free to use this for your own portfolio!
