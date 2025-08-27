const express = require('express');
const { createPost, getPosts, getPostBySlug, updatePost, deletePost, toggleLike, toggleBookmark, getLikers, getBookmarks, addView } = require('../controllers/postController');
const requireAuth = require('../middlewares/auth');
const router = express.Router();

router.post('/', requireAuth, createPost);
router.get('/', getPosts);
router.get('/:slug', getPostBySlug);
router.patch('/:id', requireAuth, updatePost);
router.delete('/:id', requireAuth, deletePost);
router.post('/:id/like', requireAuth, toggleLike);
router.post('/:id/bookmark', requireAuth, toggleBookmark);
router.get('/:id/likers', getLikers);
router.get('/:id/bookmarks', getBookmarks);
router.post('/:id/view', addView);

module.exports = router;
