const express = require('express');
const { getNotifications, markAsRead } = require('../controllers/notificationController');
const requireAuth = require('../middlewares/auth');
const router = express.Router();

router.get('/', requireAuth, getNotifications);
router.patch('/:id/read', requireAuth, markAsRead);

module.exports = router;
