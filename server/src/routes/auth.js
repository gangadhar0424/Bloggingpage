const express = require('express');
const { register, login, refresh, logout, me, socialLogin } = require('../controllers/authController');
const requireAuth = require('../middlewares/auth');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.get('/me', requireAuth, me);
router.post('/social', socialLogin); // Google/GitHub

module.exports = router;
