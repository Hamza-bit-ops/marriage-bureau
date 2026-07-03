const router = require('express').Router();
const { dashboard, approveProfile, messageActivity, listProfiles } = require('../controllers/adminController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

router.use(protect, isAdmin);

router.get('/dashboard', dashboard);
router.get('/profiles', listProfiles);
router.get('/messages-activity', messageActivity);
router.put('/approve-profile/:id', approveProfile);

module.exports = router;

