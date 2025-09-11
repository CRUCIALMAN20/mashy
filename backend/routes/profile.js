const express = require('express');
const { body, validationResult } = require('express-validator');
delete require.cache[require.resolve('../models/User')];
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Update profile
router.put('/', auth, async (req, res) => {
  try {
    const allowedUpdates = [
      'name', 'age', 'bio', 'city', 'lookingFor', 'ageRange', 'maxDistance',
      'genderPreference', 'height', 'education', 'jobTitle', 'company', 'school',
      'lifestyle', 'basics', 'interests', 'languages', 'hideAge', 'hideDistance'
    ];
    
    const updates = Object.keys(req.body);
    const isValidOperation = updates.every(update => allowedUpdates.includes(update));
    
    if (!isValidOperation) {
      return res.status(400).json({ 
        error: 'Invalid updates',
        allowedUpdates 
      });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    updates.forEach(update => {
      user[update] = req.body[update];
    });

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        age: user.age,
        bio: user.bio,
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
        languages: user.languages
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ 
      error: 'Failed to update profile',
      message: error.message 
    });
  }
});

// Add/Update photos
router.post('/photos', auth, async (req, res) => {
  try {
    const { photos } = req.body;
    
    if (!photos || !Array.isArray(photos)) {
      return res.status(400).json({ 
        error: 'Photos array is required' 
      });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Validate photo objects
    const validPhotos = photos.filter(photo => 
      photo.url && typeof photo.url === 'string'
    );

    if (validPhotos.length === 0) {
      return res.status(400).json({ 
        error: 'At least one valid photo URL is required' 
      });
    }

    // Ensure only one main photo
    let hasMain = false;
    validPhotos.forEach(photo => {
      if (photo.isMain && !hasMain) {
        hasMain = true;
      } else {
        photo.isMain = false;
      }
    });

    // If no main photo specified, make the first one main
    if (!hasMain && validPhotos.length > 0) {
      validPhotos[0].isMain = true;
    }

    user.photos = validPhotos;
    await user.save();

    res.json({
      message: 'Photos updated successfully',
      photos: user.photos
    });

  } catch (error) {
    console.error('Update photos error:', error);
    res.status(500).json({ 
      error: 'Failed to update photos',
      message: error.message 
    });
  }
});

// Update location
router.put('/location', auth, [
  body('latitude').isFloat({ min: -90, max: 90 }),
  body('longitude').isFloat({ min: -180, max: 180 }),
  body('city').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const { latitude, longitude, city } = req.body;

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.location = {
      type: 'Point',
      coordinates: [longitude, latitude]
    };

    if (city) {
      user.city = city;
    }

    await user.save();

    res.json({
      message: 'Location updated successfully',
      location: user.location,
      city: user.city
    });

  } catch (error) {
    console.error('Update location error:', error);
    res.status(500).json({ 
      error: 'Failed to update location',
      message: error.message 
    });
  }
});

// Discover profiles for swiping
router.get('/discover', auth, async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    const currentUser = await User.findById(req.userId);
    
    if (!currentUser) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Build query to exclude current user and users already swiped on
    const excludeIds = [req.userId];
    
    // Add users already swiped on (you might want to add a Swipe model to track this)
    // For now, we'll just exclude the current user
    
    let query = {
      _id: { $nin: excludeIds },
      // Basic filters
    };

    // Apply gender preference filter
    if (currentUser.genderPreference && currentUser.genderPreference !== 'Both') {
      query.gender = currentUser.genderPreference;
    }

    // Apply age range filter
    if (currentUser.ageRange) {
      query.age = {
        $gte: currentUser.ageRange.min || 18,
        $lte: currentUser.ageRange.max || 80
      };
    }

    // Find profiles
    const profiles = await User.find(query)
      .select('-password -email -__v')
      .limit(parseInt(limit))
      .sort({ lastActive: -1 }); // Show most recently active first

    console.log(`📍 Discover: Found ${profiles.length} profiles for user ${currentUser.name}`);

    res.json({
      success: true,
      profiles: profiles,
      total: profiles.length
    });

  } catch (error) {
    console.error('Discover profiles error:', error);
    res.status(500).json({ 
      error: 'Failed to discover profiles',
      message: error.message 
    });
  }
});

// Get user profile by ID
router.get('/:userId', auth, async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .select('-password -email');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Calculate distance if both users have location
    let distance = null;
    const currentUser = await User.findById(req.userId);
    
    if (currentUser.location && user.location && 
        currentUser.location.coordinates && user.location.coordinates) {
      // Simple distance calculation (you might want to use a more accurate method)
      const lat1 = currentUser.location.coordinates[1];
      const lon1 = currentUser.location.coordinates[0];
      const lat2 = user.location.coordinates[1];
      const lon2 = user.location.coordinates[0];
      
      const R = 6371; // Earth's radius in km
      const dLat = (lat2 - lat1) * Math.PI / 180;
      const dLon = (lon2 - lon1) * Math.PI / 180;
      const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                Math.sin(dLon/2) * Math.sin(dLon/2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
      distance = Math.round(R * c);
    }

    res.json({
      user: {
        id: user._id,
        name: user.name,
        age: user.hideAge ? null : user.age,
        bio: user.bio,
        photos: user.photos,
        city: user.city,
        distance: user.hideDistance ? null : distance,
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
        lastActive: user.lastActive
      }
    });

  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ 
      error: 'Failed to get user profile',
      message: error.message 
    });
  }
});

// Delete account
router.delete('/account', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Soft delete - just deactivate the account
    user.isActive = false;
    await user.save();

    res.json({
      message: 'Account deactivated successfully'
    });

  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ 
      error: 'Failed to delete account',
      message: error.message 
    });
  }
});

module.exports = router;
