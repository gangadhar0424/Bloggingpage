const express = require('express');
const { uploadImage } = require('../controllers/uploadController');
const requireAuth = require('../middlewares/auth');
const upload = require('../middlewares/upload');
const router = express.Router();

router.post('/image', requireAuth, upload.single('image'), uploadImage);

module.exports = router;
