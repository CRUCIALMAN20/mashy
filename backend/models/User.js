const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Force delete any existing model
delete mongoose.connection.models.User;

const userSchema = new mongoose.Schema({
  // Basic Information
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  
  // Profile Information
  name: {
    type: String,
    required: true,
    trim: true
  },
  age: {
    type: Number,
    required: true,
    min: 18,
    max: 100
  },
  dateOfBirth: {
    type: String,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true,
    trim: true
  },
  gender: {
    type: String,
    required: true,
    enum: ['male', 'female', 'other']
  },
  genderPreference: {
    type: String,
    required: true,
    enum: ['male', 'female', 'both']
  },
  bio: {
    type: String,
    maxlength: 500
  },
  
  // Photos
  photos: [{
    url: String,
    isMain: { type: Boolean, default: false }
  }],
  
  // Location
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      default: [0, 0]
    }
  },
  city: String,
  
  // Preferences
  lookingFor: {
    type: String,
    enum: ['Long-term partner', 'Short-term fun', 'New friends'],
    default: 'Long-term partner'
  },
  ageRange: {
    min: { type: Number, default: 18 },
    max: { type: Number, default: 35 }
  },
  maxDistance: {
    type: Number,
    default: 50 // in kilometers
  },
  // NOTE: Removed duplicate genderPreference field that conflicted with the required
  // definition above (enum: ['male','female','both']). Keeping only the first one.
  
  // Detailed Profile Information
  height: String,
  education: String,
  jobTitle: String,
  company: String,
  school: String,
  
  // Lifestyle
  lifestyle: {
    pets: String,
    drinking: String,
    smoking: String,
    workout: String,
    dietaryPreference: String,
    socialMedia: String,
    sleepingHabits: String
  },
  
  // Basics
  basics: {
    zodiac: String,
    education: String,
    familyPlans: String,
    personalityType: String,
    communicationStyle: String,
    loveStyle: String
  },
  
  // Interests
  interests: [String],
  
  // Languages
  languages: [String],
  
  // Escort Profile (only for users with escort dating goal)
  escortProfile: {
    role: {
      type: String,
      enum: ['escort', 'client'],
      required: function() {
        return this.lookingFor === 'Escort';
      }
    },
    services: [{
      type: String,
      enum: ['dinner', 'events', 'companionship', 'travel', 'business', 'entertainment', 'massage', 'personal']
    }],
    tokenRate: {
      type: Number,
      min: 0,
      required: function() {
        return this.escortProfile && this.escortProfile.role === 'escort';
      }
    }
  },
  
  // Account Status
  isActive: {
    type: Boolean,
    default: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  lastActive: {
    type: Date,
    default: Date.now
  },
  
  // Premium Features
  isPremium: {
    type: Boolean,
    default: false
  },
  premiumExpiresAt: Date,
  superLikesRemaining: {
    type: Number,
    default: 1
  },
  boostsRemaining: {
    type: Number,
    default: 0
  },
  
  // Privacy
  hideAge: {
    type: Boolean,
    default: false
  },
  hideDistance: {
    type: Boolean,
    default: false
  },
  
}, {
  timestamps: true
});

// Create geospatial index for location-based queries
userSchema.index({ location: '2dsphere' });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Get main photo
userSchema.methods.getMainPhoto = function() {
  const mainPhoto = this.photos.find(photo => photo.isMain);
  return mainPhoto ? mainPhoto.url : null;
};

// Update last active
userSchema.methods.updateLastActive = function() {
  this.lastActive = new Date();
  return this.save();
};

// Force create new model instance
const User = mongoose.model('User', userSchema);

module.exports = User;
