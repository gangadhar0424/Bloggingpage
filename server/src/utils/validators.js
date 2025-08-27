const { z } = require('zod');

const registerSchema = z.object({
  username: z.string().min(3).max(30),
  email: z.string().email(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const postSchema = z.object({
  title: z.string().max(140),
  content: z.string(),
  categories: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  excerpt: z.string().max(240).optional(),
  coverImage: z.any().optional(),
});

const commentSchema = z.object({
  body: z.string().max(1000),
  parent: z.string().optional(),
});

module.exports = {
  registerSchema,
  loginSchema,
  postSchema,
  commentSchema,
};
