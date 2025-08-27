const express = require('express');
const { getRSS } = require('../controllers/rssController');
const router = express.Router();

router.get('/', getRSS);

module.exports = router;
