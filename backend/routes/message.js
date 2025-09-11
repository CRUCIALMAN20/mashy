const express = require('express');
const { body, validationResult } = require('express-validator');
const Message = require('../models/Message');
const Match = require('../models/Match');
const auth = require('../middleware/auth');

const router = express.Router();

// Send a message
router.post('/', auth, [
  body('matchId').isMongoId(),
  body('content').trim().isLength({ min: 1, max: 1000 }),
  body('messageType').optional().isIn(['text', 'image', 'gif'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: errors.array() 
      });
    }

    const { matchId, content, messageType = 'text' } = req.body;
    const senderId = req.userId;

    // Verify the match exists and user is part of it
    const match = await Match.findOne({
      _id: matchId,
      users: senderId,
      isActive: true
    });

    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    // Get the receiver (the other user in the match)
    const receiverId = match.getOtherUser(senderId);

    // Create the message
    const message = new Message({
      match: matchId,
      sender: senderId,
      receiver: receiverId,
      content,
      messageType
    });

    await message.save();

    // Populate sender info for response
    await message.populate('sender', 'name photos');

    res.status(201).json({
      message: 'Message sent successfully',
      data: {
        id: message._id,
        content: message.content,
        messageType: message.messageType,
        sender: {
          id: message.sender._id,
          name: message.sender.name,
          mainPhoto: message.sender.photos?.find(p => p.isMain)?.url
        },
        createdAt: message.createdAt,
        isRead: message.isRead
      }
    });

  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ 
      error: 'Failed to send message',
      message: error.message 
    });
  }
});

// Get messages for a match
router.get('/match/:matchId', auth, async (req, res) => {
  try {
    const { matchId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    // Verify the match exists and user is part of it
    const match = await Match.findOne({
      _id: matchId,
      users: req.userId,
      isActive: true
    });

    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    const messages = await Message.find({ match: matchId })
      .populate('sender', 'name photos')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Mark messages as read
    await Message.updateMany(
      { 
        match: matchId, 
        receiver: req.userId, 
        isRead: false 
      },
      { 
        isRead: true, 
        readAt: new Date() 
      }
    );

    // Update unread count in match
    const unreadCount = match.unreadCount || new Map();
    unreadCount.set(req.userId.toString(), 0);
    match.unreadCount = unreadCount;
    await match.save();

    const formattedMessages = messages.reverse().map(msg => ({
      id: msg._id,
      content: msg.content,
      messageType: msg.messageType,
      sender: {
        id: msg.sender._id,
        name: msg.sender.name,
        mainPhoto: msg.sender.photos?.find(p => p.isMain)?.url
      },
      createdAt: msg.createdAt,
      isRead: msg.isRead,
      readAt: msg.readAt
    }));

    res.json({
      messages: formattedMessages,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: await Message.countDocuments({ match: matchId })
      }
    });

  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ 
      error: 'Failed to get messages',
      message: error.message 
    });
  }
});

// Mark message as read
router.put('/:messageId/read', auth, async (req, res) => {
  try {
    const { messageId } = req.params;

    const message = await Message.findOneAndUpdate(
      { 
        _id: messageId, 
        receiver: req.userId,
        isRead: false 
      },
      { 
        isRead: true, 
        readAt: new Date() 
      },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({ error: 'Message not found or already read' });
    }

    res.json({
      message: 'Message marked as read',
      data: {
        id: message._id,
        isRead: message.isRead,
        readAt: message.readAt
      }
    });

  } catch (error) {
    console.error('Mark message as read error:', error);
    res.status(500).json({ 
      error: 'Failed to mark message as read',
      message: error.message 
    });
  }
});

// Get unread message count
router.get('/unread/count', auth, async (req, res) => {
  try {
    const unreadCount = await Message.countDocuments({
      receiver: req.userId,
      isRead: false
    });

    res.json({
      unreadCount
    });

  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ 
      error: 'Failed to get unread count',
      message: error.message 
    });
  }
});

// Delete a message
router.delete('/:messageId', auth, async (req, res) => {
  try {
    const { messageId } = req.params;

    const message = await Message.findOneAndDelete({
      _id: messageId,
      sender: req.userId
    });

    if (!message) {
      return res.status(404).json({ 
        error: 'Message not found or you can only delete your own messages' 
      });
    }

    res.json({
      message: 'Message deleted successfully'
    });

  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ 
      error: 'Failed to delete message',
      message: error.message 
    });
  }
});

module.exports = router;
