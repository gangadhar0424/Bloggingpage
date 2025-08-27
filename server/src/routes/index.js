const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/users', require('./users'));
router.use('/posts', require('./posts'));
router.use('/comments', require('./comments'));
router.use('/admin', require('./admin'));
router.use('/uploads', require('./uploads'));
router.use('/categories', require('./categories'));
router.use('/tags', require('./tags'));
router.use('/notifications', require('./notifications'));
router.use('/bookmarks', require('./bookmarks'));
router.use('/followers', require('./followers'));
router.use('/reports', require('./reports'));
router.use('/sitemap', require('./sitemap'));
router.use('/rss', require('./rss'));

module.exports = router;
