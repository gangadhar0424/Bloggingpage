const Post = require('../models/Post');
const User = require('../models/User');

exports.createPost = async (req, res, next) => {
  try {
    const post = await Post.create({ ...req.body, author: req.user._id });
    res.status(201).json({ post });
  } catch (err) {
    next(err);
  }
};

exports.getPosts = async (req, res, next) => {
  try {
    const posts = await Post.find().populate('author', 'username avatar').lean();
    res.json({ posts });
  } catch (err) {
    next(err);
  }
};

exports.getPostBySlug = async (req, res, next) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug }).populate('author', 'username avatar').lean();
    if (!post) return res.status(404).json({ error: { code: 404, message: 'Post not found' } });
    res.json({ post });
  } catch (err) {
    next(err);
  }
};

exports.updatePost = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ post });
  } catch (err) {
    next(err);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post deleted' });
  } catch (err) {
    next(err);
  }
};

exports.toggleLike = async (req, res, next) => {
  // Implement like toggle logic
  res.status(501).json({ error: { code: 501, message: 'Like toggle not implemented' } });
};

exports.toggleBookmark = async (req, res, next) => {
  // Implement bookmark toggle logic
  res.status(501).json({ error: { code: 501, message: 'Bookmark toggle not implemented' } });
};

exports.getLikers = async (req, res, next) => {
  // Implement get likers logic
  res.status(501).json({ error: { code: 501, message: 'Get likers not implemented' } });
};

exports.getBookmarks = async (req, res, next) => {
  // Implement get bookmarks logic
  res.status(501).json({ error: { code: 501, message: 'Get bookmarks not implemented' } });
};

exports.addView = async (req, res, next) => {
  // Implement add view logic
  res.status(501).json({ error: { code: 501, message: 'Add view not implemented' } });
};
