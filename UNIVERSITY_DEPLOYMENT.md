# 🎓 Smashy - University Dating App

A modern, location-based dating app designed specifically for university students. Built with React Native (Expo) and Node.js/MongoDB backend.

## 🌟 Features

### For Students
- **University-focused matching**: Connect with fellow students on your campus
- **Location-based discovery**: Find matches nearby on campus
- **Smart compatibility scoring**: Advanced algorithm considers interests, lifestyle, and preferences
- **Real-time messaging**: Secure and instant messaging with matches
- **Photo profiles**: Upload up to 9 photos with easy-to-use interface
- **Detailed profiles**: Comprehensive profile fields including education, interests, lifestyle choices
- **Privacy controls**: Control who can see your profile and personal information

### Technical Features
- **Real-time matching**: Instant match notifications
- **Offline support**: Demo mode works without internet
- **Cross-platform**: Works on both iOS and Android
- **Secure authentication**: JWT-based authentication with bcrypt password hashing
- **Photo uploads**: Cloudinary integration for secure photo storage
- **Geolocation**: Location-based matching with privacy controls

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Expo CLI (`npm install -g @expo/cli`)
- Git

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd tinder-expo-master
```

### 2. Backend Setup
```bash
cd backend
npm install

# Copy environment variables
cp .env.example .env

# Edit .env file with your configuration
# IMPORTANT: Change JWT_SECRET to a secure random string
```

### 3. Frontend Setup
```bash
cd ..
npm install
```

### 4. Database Setup
Make sure MongoDB is running locally, or update `MONGODB_URI` in `.env` to point to your MongoDB Atlas cluster.

### 5. Start the Application
```bash
# Start backend (in backend directory)
cd backend
npm run dev

# Start frontend (in root directory)
cd ..
npm start
```

## 🏫 University Deployment Guide

### Phase 1: Beta Testing (Recommended)
1. **Start small**: Deploy to one dormitory or department
2. **Gather feedback**: Create a feedback system for students
3. **Monitor usage**: Track user engagement and technical issues
4. **Iterate quickly**: Make improvements based on feedback

### Phase 2: Campus-wide Launch
1. **Marketing campaign**: Social media, campus events, partnerships with student organizations
2. **Safety features**: Implement reporting system, moderation tools
3. **Campus integration**: Partner with university IT for seamless integration
4. **Success metrics**: Track daily active users, matches, and user satisfaction

### Configuration for Your University

#### 1. Update Environment Variables
```bash
# In backend/.env
UNIVERSITY_DOMAIN=youruniversity.edu
REQUIRE_UNIVERSITY_EMAIL=true
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smashy-youruniversity
```

#### 2. Customize App Branding
- Update app name in `app.json`
- Replace logo and splash screen in `assets/`
- Customize colors in `assets/styles/index.ts`

#### 3. University-specific Features
```javascript
// Add to backend/models/User.js
universityInfo: {
  year: { type: String, enum: ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'] },
  major: String,
  dormitory: String,
  greekLife: String
}
```

## 📱 App Architecture

### Frontend (React Native/Expo)
```
/screens/          - App screens
/components/       - Reusable components
/services/         - API and utility services
/context/          - React Context for state management
/assets/           - Images, styles, data
```

### Backend (Node.js/Express)
```
/models/           - MongoDB schemas
/routes/           - API endpoints
/middleware/       - Authentication and validation
/controllers/      - Business logic
```

## 🛡️ Security & Privacy

### Implemented Security Features
- **Password encryption**: bcrypt with salt rounds
- **JWT authentication**: Secure token-based authentication
- **Input validation**: express-validator for all user inputs
- **CORS protection**: Configured for production deployment
- **Rate limiting**: Prevents spam and abuse
- **Photo validation**: Image type and size validation

### Privacy Features
- **Location privacy**: Users control location sharing precision
- **Block and report**: Users can block and report other users
- **Data deletion**: Users can delete their accounts and data
- **University verification**: Email verification for university students

## 📊 Analytics & Monitoring

### Key Metrics to Track
- Daily/Monthly Active Users (DAU/MAU)
- Match success rate
- Message response rate
- User retention
- App crashes and performance issues

### Recommended Tools
- **Analytics**: Google Analytics, Mixpanel
- **Crash reporting**: Sentry
- **Performance**: New Relic, Datadog
- **User feedback**: In-app feedback forms

## 🔧 Maintenance & Updates

### Regular Tasks
- **Database backups**: Automated daily backups
- **Security updates**: Keep all dependencies updated
- **Performance monitoring**: Monitor server response times
- **User moderation**: Review reported users and content

### Scaling Considerations
- **CDN**: Use Cloudinary or AWS CloudFront for images
- **Database**: MongoDB Atlas for managed scaling
- **Server**: Consider AWS, Google Cloud, or Heroku for hosting
- **Real-time**: Socket.io for real-time messaging at scale

## 🎯 Marketing Strategy

### Launch Strategy
1. **Pre-launch**: Create Instagram/TikTok accounts, build anticipation
2. **Soft launch**: Beta test with 50-100 students
3. **Official launch**: Campus-wide announcement, events
4. **Growth**: Referral programs, partnerships with student organizations
 
### Content Ideas
- **Safety tips**: Dating safety guides
- **Success stories**: Share (anonymous) success stories
- **Campus events**: Integration with university events calendar
- **Student spotlights**: Feature interesting student profiles (with permission)

## 📞 Support & Feedback

### User Support
- In-app help center
- Email support: support@yourdomain.com
- FAQ section
- Video tutorials

### Feedback Collection
- In-app rating prompts
- Regular surveys
- Focus groups
- Social media monitoring

## 🚨 Emergency Procedures

### Security Incidents
1. **Immediate response**: Disable affected accounts
2. **Investigation**: Log analysis, user reports
3. **Communication**: Transparent communication with users
4. **Prevention**: Implement fixes to prevent recurrence

### Technical Issues
1. **Monitoring**: 24/7 server monitoring
2. **Rollback plan**: Quick rollback for broken deployments
3. **Communication**: Status page for service updates
4. **Recovery**: Automated backup restoration procedures

## 📄 Legal Considerations

### Required Documents
- Terms of Service
- Privacy Policy
- Community Guidelines
- Data Processing Agreement (GDPR compliance)

### University Partnership
- **Data sharing agreement**: Clear terms on data handling
- **Liability insurance**: Consider liability coverage
- **Code of conduct**: Align with university values
- **Emergency contacts**: 24/7 contact for urgent issues

## 🎉 Success Metrics

### 30-Day Goals
- 500+ registered users
- 50+ daily active users
- 100+ matches made
- 4.0+ app store rating

### 90-Day Goals
- 2000+ registered users
- 200+ daily active users
- 1000+ matches made
- Featured by university in student newsletter

## 💡 Future Features

### Planned Enhancements
- **Video profiles**: Short video introductions
- **Event integration**: Campus event matching
- **Study groups**: Academic collaboration features
- **Mental health**: Resources and support integration
- **International students**: Multi-language support

### Advanced Features
- **AI matching**: Machine learning for better matches
- **Voice messages**: Audio messaging feature
- **Group activities**: Group hangout organization
- **Alumni network**: Post-graduation connections

---

## 🤝 Contributing

We welcome contributions! Please read our contributing guidelines and submit pull requests for any improvements.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Need Help?

- Check our [Wiki](wiki-link) for detailed guides
- Join our [Discord](discord-link) for community support
- Email us at [support@yourdomain.com](mailto:support@yourdomain.com)

---

**Ready to launch your university dating app? Follow this guide and create meaningful connections on your campus! 💕**
