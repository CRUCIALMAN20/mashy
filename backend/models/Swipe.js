const mongoose = require('mongoose');

const swipeSchema = new mongoose.Schema({
  swiper: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  swiped: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  action: {
    type: String,
    enum: ['like', 'dislike', 'superlike'],
    required: true
  },
  isMatch: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate swipes
swipeSchema.index({ swiper: 1, swiped: 1 }, { unique: true });

// Check if this swipe creates a match
swipeSchema.post('save', async function() {
  if (this.action === 'like' || this.action === 'superlike') {
    // Check if the swiped user has also liked the swiper
    const reciprocalSwipe = await this.constructor.findOne({
      swiper: this.swiped,
      swiped: this.swiper,
      action: { $in: ['like', 'superlike'] }
    });

    if (reciprocalSwipe) {
      // It's a match! Update both swipes
      this.isMatch = true;
      reciprocalSwipe.isMatch = true;
      
      await this.save();
      await reciprocalSwipe.save();

      // Create a match document
      const Match = require('./Match');
      await Match.create({
        users: [this.swiper, this.swiped],
        createdBy: this.swiper
      });
    }
  }
});

module.exports = mongoose.model('Swipe', swipeSchema);
