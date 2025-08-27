const express = require('express');
const { getTags, createTag } = require('../controllers/tagController');
const requireAuth = require('../middlewares/auth');
const requireRole = require('../middlewares/roles');
const router = express.Router();

router.get('/', getTags);
router.post('/', requireAuth, requireRole('admin'), createTag);

module.exports = router;
