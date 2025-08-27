const express = require('express');
const { getComments, addComment, updateComment, deleteComment } = require('../controllers/commentController');
const requireAuth = require('../middlewares/auth');
const router = express.Router();

router.get('/:postId/comments', getComments);
router.post('/:postId/comments', requireAuth, addComment);
router.patch('/:id', requireAuth, updateComment);
router.delete('/:id', requireAuth, deleteComment);

module.exports = router;
