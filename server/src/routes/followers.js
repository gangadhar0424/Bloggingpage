const express = require('express');
const { getFollowers, getFollowing, toggleFollow } = require('../controllers/followerController');
const requireAuth = require('../middlewares/auth');
const router = express.Router();

router.get('/followers', requireAuth, getFollowers);
router.get('/following', requireAuth, getFollowing);
router.post('/:userId', requireAuth, toggleFollow);

module.exports = router;
