const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Clear mongoose models cache to ensure schema updates are loaded
if (mongoose.models) {
  Object.keys(mongoose.models).forEach(key => delete mongoose.models[key]);
}
if (mongoose.modelSchemas) {
  Object.keys(mongoose.modelSchemas).forEach(key => delete mongoose.modelSchemas[key]);
}

// Import routes
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const swipeRoutes = require('./routes/swipe');
const matchRoutes = require('./routes/match');
const messageRoutes = require('./routes/message');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware - Configure CORS for React Native
app.use(cors({
  origin: '*', // Allow all origins for React Native
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: false // Set to false for wildcard origin
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
// Safe debug: show whether MONGODB_URI is present (masked)
const rawMongoUri = process.env.MONGODB_URI;
if (rawMongoUri) {
  try {
    const masked = rawMongoUri.replace(/:(?:[^:@\/]+)@/, ':*****@');
    console.log('🔒 MONGODB_URI loaded (masked):', masked.substring(0, 120));
  } catch (err) {
    console.log('🔒 MONGODB_URI loaded (masked)');
  }
} else {
  console.log('⚠️  MONGODB_URI not set in environment');
}

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smashy', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('📦 Connected to MongoDB');
  console.log(`🗄️  Database: ${process.env.NODE_ENV === 'production' ? 'Atlas Cloud' : 'Local MongoDB'}`);
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  console.log('💡 Tip: Make sure MongoDB is running locally or check Atlas IP whitelist');
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/swipe', swipeRoutes);
app.use('/api/match', matchRoutes);
app.use('/api/message', messageRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: '💕 Welcome to Smashy API!', 
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      profile: '/api/profile',
      swipe: '/api/swipe',
      match: '/api/match',
      message: '/api/message'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!', 
    message: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    message: `${req.method} ${req.path} does not exist` 
  });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Smashy API server running on port ${PORT}`);
  console.log(`📱 Access at: http://localhost:${PORT}`);
  console.log(`🌐 Network access at: http://192.168.0.102:${PORT}`);
});

// Socket.io for real-time messaging
const io = require('socket.io')(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log('👤 User connected:', socket.id);

  socket.on('join_room', (roomId) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);
  });

  socket.on('send_message', (data) => {
    socket.to(data.roomId).emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('👤 User disconnected:', socket.id);
  });
});

module.exports = app;
