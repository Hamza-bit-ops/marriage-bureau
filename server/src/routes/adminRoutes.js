const router = require('express').Router();
const { dashboard, approveProfile, messageActivity } = require('../controllers/adminController');
const { protect, requireRole } = require('../middleware/authMiddleware');

router.use(protect, requireRole('admin'));

router.get('/dashboard', dashboard);
router.get('/messages-activity', messageActivity);
router.put('/approve-profile', approveProfile);

module.exports = router;

