require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Post = require('./models/Post');
const Category = require('./models/Category');
const Tag = require('./models/Tag');
const Comment = require('./models/Comment');
const bcrypt = require('bcryptjs');

const seed = async () => {
  await connectDB();
  await User.deleteMany();
  await Post.deleteMany();
  await Category.deleteMany();
  await Tag.deleteMany();
  await Comment.deleteMany();

  const admin = await User.create({
    username: 'admin',
    email: 'admin@example.com',
    password: await bcrypt.hash('AdminPass123', 10),
    role: 'admin'
  });

  const users = await User.insertMany([
    { username: 'user1', email: 'user1@example.com', password: await bcrypt.hash('UserPass123', 10) },
    { username: 'user2', email: 'user2@example.com', password: await bcrypt.hash('UserPass123', 10) },
    { username: 'user3', email: 'user3@example.com', password: await bcrypt.hash('UserPass123', 10) }
  ]);

  const categories = await Category.insertMany([
    { name: 'Tech', slug: 'tech' },
    { name: 'Life', slug: 'life' }
  ]);
  const tags = await Tag.insertMany([
    { name: 'React', slug: 'react' },
    { name: 'Node', slug: 'node' }
  ]);

  // Create posts, comments, etc. as needed...

  console.log('Seed complete!');
  process.exit();
};

seed();
