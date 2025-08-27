const express = require('express');
const { getAllPosts, editPost, deletePost, getAllUsers, setUserRole, setUserStatus } = require('../controllers/adminController');
const requireAuth = require('../middlewares/auth');
const requireRole = require('../middlewares/roles');
const router = express.Router();

router.get('/posts', requireAuth, requireRole('admin'), getAllPosts);
router.patch('/posts/:id', requireAuth, requireRole('admin'), editPost);
router.delete('/posts/:id', requireAuth, requireRole('admin'), deletePost);
router.get('/users', requireAuth, requireRole('admin'), getAllUsers);
router.patch('/users/:id/role', requireAuth, requireRole('admin'), setUserRole);
router.patch('/users/:id/status', requireAuth, requireRole('admin'), setUserStatus);

module.exports = router;
