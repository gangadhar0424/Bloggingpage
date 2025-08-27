const express = require('express');
const { getSitemap } = require('../controllers/sitemapController');
const router = express.Router();

router.get('/', getSitemap);

module.exports = router;
