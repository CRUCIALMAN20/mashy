const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

// Aggressively clear cache for User model to ensure schema updates
delete require.cache[require.resolve('../models/User')];
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Register
router.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('name').trim().isLength({ min: 2 }),
  body('dateOfBirth').notEmpty(),
  body('phoneNumber').notEmpty(),
  body('gender').isIn(['male', 'female', 'other']),
  body('genderPreference').isIn(['male', 'female', 'both'])
], async (req, res) => {
  try {
    console.log('Incoming registration body:', req.body);
    const gpPath = User.schema.path('genderPreference');
    if (gpPath && gpPath.options && gpPath.options.enum) {
      console.log('Model genderPreference enum values:', gpPath.options.enum);
    } else {
      console.log('Could not read genderPreference enum from model');
    }
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const { email, password, name, dateOfBirth, phoneNumber, gender, genderPreference } = req.body;

    // Calculate age from date of birth
    const [day, month, year] = dateOfBirth.split('/').map(num => parseInt(num));
    const today = new Date();
    const birthDate = new Date(year, month - 1, day);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const finalAge = (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) ? age - 1 : age;

    if (finalAge < 18) {
      return res.status(400).json({ 
        error: 'You must be at least 18 years old to register' 
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        error: 'User already exists with this email' 
      });
    }

    // Create new user
    const user = new User({
      email,
      password,
      name,
      age: finalAge,
      dateOfBirth,
      phoneNumber,
      gender,
      genderPreference
    });

    await user.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        age: user.age
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      error: 'Failed to register user',
      message: error.message 
    });
  }
});

// Login
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').exists()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ 
        error: 'Invalid email or password' 
      });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ 
        error: 'Invalid email or password' 
      });
    }

    // Update last active
    await user.updateLastActive();

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        age: user.age,
        photos: user.photos,
        isVerified: user.isVerified,
        isPremium: user.isPremium
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      error: 'Failed to login',
      message: error.message 
    });
  }
});

// Get current user profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        age: user.age,
        bio: user.bio,
        photos: user.photos,
        location: user.location,
        city: user.city,
        lookingFor: user.lookingFor,
        height: user.height,
        education: user.education,
        jobTitle: user.jobTitle,
        company: user.company,
        school: user.school,
        lifestyle: user.lifestyle,
        basics: user.basics,
        interests: user.interests,
        languages: user.languages,
        isVerified: user.isVerified,
        isPremium: user.isPremium,
        superLikesRemaining: user.superLikesRemaining,
        boostsRemaining: user.boostsRemaining
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ 
      error: 'Failed to get user profile',
      message: error.message 
    });
  }
});

// Refresh token
router.post('/refresh', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const token = jwt.sign(
      { userId: user._id }, 
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Token refreshed successfully',
      token
    });
  } catch (error) {
    console.error('Token refresh error:', error);
    res.status(500).json({ 
      error: 'Failed to refresh token',
      message: error.message 
    });
  }
});

module.exports = router;
