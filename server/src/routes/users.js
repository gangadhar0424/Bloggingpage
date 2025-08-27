const express = require('express');
const { getUserProfile, updateMe, getUserPosts, followUser, unfollowUser, getFollowers, getFollowing } = require('../controllers/userController');
const requireAuth = require('../middlewares/auth');
const router = express.Router();

router.get('/:id', getUserProfile);
router.patch('/me', requireAuth, updateMe);
router.get('/:id/posts', getUserPosts);
router.post('/:id/follow', requireAuth, followUser);
router.post('/:id/unfollow', requireAuth, unfollowUser);
router.get('/:id/followers', getFollowers);
router.get('/:id/following', getFollowing);

module.exports = router;
