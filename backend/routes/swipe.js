const express = require('express');
const { body, validationResult } = require('express-validator');
delete require.cache[require.resolve('../models/User')];
const User = require('../models/User');
const Swipe = require('../models/Swipe');
const auth = require('../middleware/auth');

const router = express.Router();

// Swipe on a user
router.post('/', auth, [
  body('targetUserId').isMongoId(),
  body('action').isIn(['like', 'dislike', 'superlike'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const { targetUserId, action } = req.body;
    const swiperId = req.userId;

    // Can't swipe on yourself
    if (swiperId === targetUserId) {
      return res.status(400).json({ 
        error: 'Cannot swipe on yourself' 
      });
    }

    // Check if target user exists
    const targetUser = await User.findById(targetUserId);
    if (!targetUser) {
      return res.status(404).json({ 
        error: 'User not found' 
      });
    }

    // Check if already swiped
    const existingSwipe = await Swipe.findOne({
      swiper: swiperId,
      swiped: targetUserId
    });

    if (existingSwipe) {
      return res.status(400).json({ 
        error: 'Already swiped on this user' 
      });
    }

    // Check super like limits for non-premium users
    if (action === 'superlike') {
      const swiper = await User.findById(swiperId);
      if (!swiper.isPremium && swiper.superLikesRemaining <= 0) {
        return res.status(400).json({ 
          error: 'No super likes remaining. Upgrade to premium for unlimited super likes!' 
        });
      }

      // Decrease super like count for non-premium users
      if (!swiper.isPremium) {
        swiper.superLikesRemaining -= 1;
        await swiper.save();
      }
    }

    // Create the swipe
    const swipe = new Swipe({
      swiper: swiperId,
      swiped: targetUserId,
      action
    });

    await swipe.save();

    // Check if it's a match (handled in Swipe model post-save hook)
    const savedSwipe = await Swipe.findById(swipe._id);

    res.json({
      message: 'Swipe recorded successfully',
      isMatch: savedSwipe.isMatch,
      action,
      targetUser: {
        id: targetUser._id,
        name: targetUser.name,
        photos: targetUser.photos
      }
    });

  } catch (error) {
    console.error('Swipe error:', error);
    res.status(500).json({ 
      error: 'Failed to record swipe',
      message: error.message 
    });
  }
});

// Get potential matches (users to swipe on)
router.get('/potential-matches', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Get users that this user has already swiped on
    const swipedUserIds = await Swipe.find({ swiper: req.userId })
      .distinct('swiped');

    // Build query for potential matches
    const query = {
      _id: { 
        $ne: req.userId, // Not the current user
        $nin: swipedUserIds // Not already swiped on
      },
      isActive: true
    };

    // Apply age preferences
    if (user.ageRange) {
      query.age = {
        $gte: user.ageRange.min,
        $lte: user.ageRange.max
      };
    }

    // Apply location filter if user has location set
    if (user.location && user.location.coordinates && user.maxDistance) {
      query.location = {
        $near: {
          $geometry: user.location,
          $maxDistance: user.maxDistance * 1000 // Convert km to meters
        }
      };
    }

    const potentialMatches = await User.find(query)
      .select('name age bio photos location city lookingFor interests isVerified')
      .limit(20) // Limit to 20 potential matches
      .sort({ lastActive: -1 }); // Sort by most recently active

    res.json({
      potentialMatches: potentialMatches.map(match => ({
        id: match._id,
        name: match.name,
        age: match.age,
        bio: match.bio,
        photos: match.photos,
        city: match.city,
        lookingFor: match.lookingFor,
        interests: match.interests,
        isVerified: match.isVerified,
        mainPhoto: match.getMainPhoto()
      }))
    });

  } catch (error) {
    console.error('Get potential matches error:', error);
    res.status(500).json({ 
      error: 'Failed to get potential matches',
      message: error.message 
    });
  }
});

// Get swipe history
router.get('/history', auth, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    
    const swipes = await Swipe.find({ swiper: req.userId })
      .populate('swiped', 'name photos')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    res.json({
      swipes: swipes.map(swipe => ({
        id: swipe._id,
        action: swipe.action,
        isMatch: swipe.isMatch,
        createdAt: swipe.createdAt,
        user: {
          id: swipe.swiped._id,
          name: swipe.swiped.name,
          mainPhoto: swipe.swiped.getMainPhoto()
        }
      })),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get swipe history error:', error);
    res.status(500).json({ 
      error: 'Failed to get swipe history',
      message: error.message 
    });
  }
});

// Get users who liked the current user
router.get('/likes', auth, async (req, res) => {
  try {
    const userId = req.userId;

    // Find all swipes where someone liked this user
    const likes = await Swipe.find({
      swiped: userId,
      action: { $in: ['like', 'superlike'] }
    })
    .populate('swiper', 'name age mainPhoto images bio interests location')
    .sort({ createdAt: -1 });

    // Filter out matches (where current user already liked them back)
    const unmatchedLikes = [];
    
    for (const like of likes) {
      // Check if current user has already swiped on this person
      const reciprocalSwipe = await Swipe.findOne({
        swiper: userId,
        swiped: like.swiper._id
      });

      // Only include if current user hasn't swiped on them yet
      if (!reciprocalSwipe) {
        unmatchedLikes.push({
          id: like.swiper._id,
          name: like.swiper.name,
          age: like.swiper.age,
          image: like.swiper.mainPhoto || (like.swiper.images && like.swiper.images[0]),
          bio: like.swiper.bio,
          interests: like.swiper.interests,
          location: like.swiper.location,
          likedAt: like.createdAt,
          actionType: like.action
        });
      }
    }

    res.json({
      success: true,
      data: unmatchedLikes,
      count: unmatchedLikes.length
    });

  } catch (error) {
    console.error('Get likes error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Failed to get likes',
      message: error.message 
    });
  }
});

module.exports = router;
