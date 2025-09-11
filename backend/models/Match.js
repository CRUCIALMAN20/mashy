const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  users: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastMessageAt: {
    type: Date,
    default: Date.now
  },
  unreadCount: {
    type: Map,
    of: Number,
    default: new Map()
  }
}, {
  timestamps: true
});

// Index for efficient querying
matchSchema.index({ users: 1, isActive: 1 });
matchSchema.index({ lastMessageAt: -1 });

// Get the other user in the match
matchSchema.methods.getOtherUser = function(currentUserId) {
  return this.users.find(userId => !userId.equals(currentUserId));
};

// Update last message time
matchSchema.methods.updateLastMessage = function() {
  this.lastMessageAt = new Date();
  return this.save();
};

module.exports = mongoose.model('Match', matchSchema);
