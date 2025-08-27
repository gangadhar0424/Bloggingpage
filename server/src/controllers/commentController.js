const Comment = require('../models/Comment');

exports.getComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).lean();
    res.json({ comments });
  } catch (err) {
    next(err);
  }
};

exports.addComment = async (req, res, next) => {
  try {
    const comment = await Comment.create({ ...req.body, post: req.params.postId, author: req.user._id });
    res.status(201).json({ comment });
  } catch (err) {
    next(err);
  }
};

exports.updateComment = async (req, res, next) => {
  try {
    const comment = await Comment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ comment });
  } catch (err) {
    next(err);
  }
};

exports.deleteComment = async (req, res, next) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Comment deleted' });
  } catch (err) {
    next(err);
  }
};
