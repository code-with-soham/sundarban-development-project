# Sundarbans Development Project

A MERN stack application to connect farmers and buyers in the Sundarbans region. This platform empowers local farmers by providing a digital marketplace to sell their produce directly to consumers.

## Technology Stack
- **MongoDB**: NoSQL database for product and user data
- **Express.js**: Backend web application framework
- **React**: Frontend web application
- **Node.js**: Server-side runtime environment
- **React Native**: Mobile application

## Features
- User authentication with seller/buyer roles
- Seller dashboard for product management
- Buyer interface for product browsing
- Direct phone communication between buyers and sellers
- Image upload for product listings

## Project Structure
```
sundarbans-development/
├── backend/          # Express.js API server
├── frontend/         # React web application
├── mobile/           # React Native mobile app
└── README.md
```

## Setup Instructions

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Set up MongoDB connection
4. Start server: `npm run dev`

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start development server: `npm start`

### Mobile App Setup
1. Navigate to mobile directory: `cd mobile`
2. Install dependencies: `npm install`
3. Start development: `npx react-native run-android` or `npx react-native run-ios`
