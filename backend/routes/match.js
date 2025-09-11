const express = require('express');
const Match = require('../models/Match');
delete require.cache[require.resolve('../models/User')];
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all matches for current user
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    
    const matches = await Match.find({
      users: req.userId,
      isActive: true
    })
    .populate('users', 'name photos isVerified lastActive')
    .sort({ lastMessageAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);

    const formattedMatches = matches.map(match => {
      const otherUser = match.users.find(user => !user._id.equals(req.userId));
      
      return {
        id: match._id,
        user: {
          id: otherUser._id,
          name: otherUser.name,
          photos: otherUser.photos,
          mainPhoto: otherUser.photos?.find(p => p.isMain)?.url || otherUser.photos?.[0]?.url,
          isVerified: otherUser.isVerified,
          lastActive: otherUser.lastActive
        },
        lastMessageAt: match.lastMessageAt,
        unreadCount: match.unreadCount?.get(req.userId.toString()) || 0,
        createdAt: match.createdAt
      };
    });

    res.json({
      matches: formattedMatches,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: await Match.countDocuments({
          users: req.userId,
          isActive: true
        })
      }
    });

  } catch (error) {
    console.error('Get matches error:', error);
    res.status(500).json({ 
      error: 'Failed to get matches',
      message: error.message 
    });
  }
});

// Get match details
router.get('/:matchId', auth, async (req, res) => {
  try {
    const { matchId } = req.params;

    const match = await Match.findOne({
      _id: matchId,
      users: req.userId,
      isActive: true
    })
    .populate('users', 'name age bio photos city lookingFor interests isVerified lastActive');

    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    const otherUser = match.users.find(user => !user._id.equals(req.userId));

    res.json({
      match: {
        id: match._id,
        user: {
          id: otherUser._id,
          name: otherUser.name,
          age: otherUser.age,
          bio: otherUser.bio,
          photos: otherUser.photos,
          city: otherUser.city,
          lookingFor: otherUser.lookingFor,
          interests: otherUser.interests,
          isVerified: otherUser.isVerified,
          lastActive: otherUser.lastActive
        },
        lastMessageAt: match.lastMessageAt,
        unreadCount: match.unreadCount?.get(req.userId.toString()) || 0,
        createdAt: match.createdAt
      }
    });

  } catch (error) {
    console.error('Get match details error:', error);
    res.status(500).json({ 
      error: 'Failed to get match details',
      message: error.message 
    });
  }
});

// Unmatch (delete match)
router.delete('/:matchId', auth, async (req, res) => {
  try {
    const { matchId } = req.params;

    const match = await Match.findOne({
      _id: matchId,
      users: req.userId,
      isActive: true
    });

    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    // Soft delete - deactivate the match
    match.isActive = false;
    await match.save();

    res.json({
      message: 'Match deleted successfully'
    });

  } catch (error) {
    console.error('Delete match error:', error);
    res.status(500).json({ 
      error: 'Failed to delete match',
      message: error.message 
    });
  }
});

// Get match statistics
router.get('/stats/overview', auth, async (req, res) => {
  try {
    const totalMatches = await Match.countDocuments({
      users: req.userId,
      isActive: true
    });

    const recentMatches = await Match.countDocuments({
      users: req.userId,
      isActive: true,
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } // Last 7 days
    });

    res.json({
      stats: {
        totalMatches,
        recentMatches,
        newMatchesToday: await Match.countDocuments({
          users: req.userId,
          isActive: true,
          createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Last 24 hours
        })
      }
    });

  } catch (error) {
    console.error('Get match stats error:', error);
    res.status(500).json({ 
      error: 'Failed to get match statistics',
      message: error.message 
    });
  }
});

module.exports = router;
