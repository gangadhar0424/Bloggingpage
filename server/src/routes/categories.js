const express = require('express');
const { getCategories, createCategory } = require('../controllers/categoryController');
const requireAuth = require('../middlewares/auth');
const requireRole = require('../middlewares/roles');
const router = express.Router();

router.get('/', getCategories);
router.post('/', requireAuth, requireRole('admin'), createCategory);

module.exports = router;
