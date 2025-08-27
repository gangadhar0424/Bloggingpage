const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: { type: String, unique: true, required: true, trim: true },
  slug: { type: String, unique: true },
});

module.exports = mongoose.model('Category', categorySchema);
