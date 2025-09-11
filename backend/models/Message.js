const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  match: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Match',
    required: true
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  content: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  messageType: {
    type: String,
    enum: ['text', 'image', 'gif'],
    default: 'text'
  },
  isRead: {
    type: Boolean,
    default: false
  },
  readAt: Date,
  isDelivered: {
    type: Boolean,
    default: false
  },
  deliveredAt: Date
}, {
  timestamps: true
});

// Index for efficient querying
messageSchema.index({ match: 1, createdAt: -1 });
messageSchema.index({ receiver: 1, isRead: 1 });

// Update match's last message time when a message is created
messageSchema.post('save', async function() {
  const Match = require('./Match');
  await Match.findByIdAndUpdate(this.match, {
    lastMessageAt: this.createdAt
  });
});

module.exports = mongoose.model('Message', messageSchema);
