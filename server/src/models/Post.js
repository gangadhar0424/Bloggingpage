const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  slug:  { type: String, unique: true, index: true },
  excerpt: { type: String, maxlength: 240 },
  content: { type: String, required: true }, // HTML from React-Quill
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  coverImage: { url: String, publicId: String },
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Category' }],
  tags: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tag' }],
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  likeCount: { type: Number, default: 0 },
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  bookmarkCount: { type: Number, default: 0 },
  commentCount: { type: Number, default: 0 },
  isPublished: { type: Boolean, default: true },
  isDraft: { type: Boolean, default: false },
  publishedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  viewCount: { type: Number, default: 0 },
  readingTime: { type: Number, default: 1 }, // in minutes
  reports: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Report' }],
}, { timestamps: true });

postSchema.index({ title: 'text', excerpt: 'text', content: 'text' });

module.exports = mongoose.model('Post', postSchema);
