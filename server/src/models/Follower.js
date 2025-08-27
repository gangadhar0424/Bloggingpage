const mongoose = require('mongoose');

const followerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // the user being followed
  follower: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // the follower
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Follower', followerSchema);
