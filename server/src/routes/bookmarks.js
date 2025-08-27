const express = require('express');
const { getBookmarks, toggleBookmark } = require('../controllers/bookmarkController');
const requireAuth = require('../middlewares/auth');
const router = express.Router();

router.get('/', requireAuth, getBookmarks);
router.post('/:postId', requireAuth, toggleBookmark);

module.exports = router;
