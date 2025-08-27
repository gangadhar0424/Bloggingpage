const express = require('express');
const { reportContent, getReports, reviewReport } = require('../controllers/reportController');
const requireAuth = require('../middlewares/auth');
const requireRole = require('../middlewares/roles');
const router = express.Router();

router.post('/', requireAuth, reportContent);
router.get('/', requireAuth, requireRole('admin'), getReports);
router.patch('/:id/review', requireAuth, requireRole('admin'), reviewReport);

module.exports = router;
