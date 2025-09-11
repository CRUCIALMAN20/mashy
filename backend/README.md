# Smashy Dating App Backend

A comprehensive backend API for the Smashy dating app built with Node.js, Express, and MongoDB.

## 🚀 Features

- **User Authentication** (Register, Login, JWT tokens)
- **Profile Management** (Photos, Bio, Preferences)
- **Smart Matching Algorithm** (Age, Distance, Preferences)
- **Swipe System** (Like, Dislike, Super Like)
- **Real-time Messaging** (Socket.io integration)
- **Match Management** (View matches, Unmatch)
- **Location-based Discovery** (Geographic filtering)
- **Premium Features** (Super likes, Boosts)

## 📦 Installation

1. **Clone and Navigate**
   ```bash
   cd backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Update MONGODB_URI in .env

5. **Start the Server**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## 🛠️ API Endpoints

### Authentication
```
POST /api/auth/register    # Register new user
POST /api/auth/login       # Login user
GET  /api/auth/me          # Get current user
POST /api/auth/refresh     # Refresh JWT token
```

### Profile Management
```
PUT  /api/profile          # Update profile
POST /api/profile/photos   # Upload/update photos
PUT  /api/profile/location # Update location
GET  /api/profile/:userId  # Get user profile
DELETE /api/profile/account # Delete account
```

### Swiping & Discovery
```
POST /api/swipe            # Swipe on user (like/dislike/superlike)
GET  /api/swipe/potential-matches # Get users to swipe on
GET  /api/swipe/history    # Get swipe history
```

### Matches
```
GET  /api/match            # Get all matches
GET  /api/match/:matchId   # Get match details
DELETE /api/match/:matchId # Unmatch
GET  /api/match/stats/overview # Match statistics
```

### Messaging
```
POST /api/message          # Send message
GET  /api/message/match/:matchId # Get messages for match
PUT  /api/message/:messageId/read # Mark as read
GET  /api/message/unread/count # Unread count
DELETE /api/message/:messageId # Delete message
```

## 📊 Database Schema

### User Model
- Basic info (name, age, email, password)
- Profile data (bio, photos, preferences)
- Location (coordinates, city)
- Premium features (super likes, boosts)
- Privacy settings

### Swipe Model
- Swiper and swiped user references
- Action type (like, dislike, superlike)
- Match detection
- Timestamps

### Match Model
- User references
- Activity status
- Last message time
- Unread counts

### Message Model
- Match reference
- Sender/receiver
- Content and type
- Read status

## 🔧 Configuration

### Environment Variables
```
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/smashy
JWT_SECRET=your-secret-key
```

### Optional Services
```
# Image uploads (Cloudinary)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email notifications
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_password
```

## 🔐 Authentication

All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## 🌐 Real-time Features

Socket.io integration for:
- Real-time messaging
- Match notifications
- Online status
- Typing indicators

## 📱 Frontend Integration

### Example API Usage (React Native)
```javascript
// Login
const response = await fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});

// Swipe
const swipeResponse = await fetch('http://localhost:3000/api/swipe', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({ targetUserId, action: 'like' })
});
```

## 🚨 Error Handling

All endpoints return consistent error responses:
```json
{
  "error": "Error description",
  "message": "Detailed error message",
  "details": [...] // Validation errors if applicable
}
```

## 📈 Performance & Scaling

- MongoDB indexes for efficient queries
- JWT tokens for stateless authentication
- Pagination for large datasets
- Geographic queries for location matching
- Rate limiting (implement as needed)

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Start development server with hot reload
npm run dev
```

## 🚀 Deployment

1. **Environment Setup**
   - Set production environment variables
   - Configure MongoDB Atlas
   - Set up image hosting (Cloudinary)

2. **Deploy Options**
   - Heroku
   - AWS EC2
   - Digital Ocean
   - Vercel (serverless)

3. **Production Considerations**
   - Enable CORS for your frontend domain
   - Set up SSL certificates
   - Configure reverse proxy (Nginx)
   - Set up monitoring and logging

## 🤝 API Integration with React Native

Update your React Native app to use the backend:

1. **Install HTTP client**
   ```bash
   npm install axios
   ```

2. **Create API service**
   ```javascript
   // services/api.js
   import axios from 'axios';

   const API_URL = 'http://localhost:3000/api';

   export const api = axios.create({
     baseURL: API_URL,
     headers: {
       'Content-Type': 'application/json',
     },
   });

   // Add token to requests
   api.interceptors.request.use((config) => {
     const token = // get from storage
     if (token) {
       config.headers.Authorization = `Bearer ${token}`;
     }
     return config;
   });
   ```

3. **Replace static data with API calls**
   ```javascript
   // Get potential matches
   const matches = await api.get('/swipe/potential-matches');
   
   // Swipe action
   const result = await api.post('/swipe', {
     targetUserId: userId,
     action: 'like'
   });
   ```

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose ODM](https://mongoosejs.com/)
- [Socket.io](https://socket.io/)
- [JWT.io](https://jwt.io/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
