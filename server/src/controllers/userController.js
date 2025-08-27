const User = require('../models/User');
const Post = require('../models/Post');

exports.getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: { code: 404, message: 'User not found' } });
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.updateMe = async (req, res, next) => {
  try {
    const updates = req.body;
    if (req.file) updates.avatar = req.file;
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    res.json({ user });
  } catch (err) {
    next(err);
  }
};

exports.getUserPosts = async (req, res, next) => {
  try {
    const posts = await Post.find({ author: req.params.id }).lean();
    res.json({ posts });
  } catch (err) {
    next(err);
  }
};

exports.followUser = async (req, res, next) => {
  // Implement follow logic
  res.status(501).json({ error: { code: 501, message: 'Follow not implemented' } });
};

exports.unfollowUser = async (req, res, next) => {
  // Implement unfollow logic
  res.status(501).json({ error: { code: 501, message: 'Unfollow not implemented' } });
};

exports.getFollowers = async (req, res, next) => {
  // Implement get followers logic
  res.status(501).json({ error: { code: 501, message: 'Get followers not implemented' } });
};

exports.getFollowing = async (req, res, next) => {
  // Implement get following logic
  res.status(501).json({ error: { code: 501, message: 'Get following not implemented' } });
};
