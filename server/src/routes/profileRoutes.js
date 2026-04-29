const router = require('express').Router();
const {
  upsertMyProfile,
  getProfiles,
  searchProfiles,
  suggestedMatches,
  updateProfileById,
  myProfile,
} = require('../controllers/profileController');
const { protect, requireRole } = require('../middleware/authMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

router.get('/', protect, getProfiles);
router.get('/search', protect, searchProfiles);
router.get('/suggested', protect, suggestedMatches);
router.get('/me', protect, myProfile);

router.post('/', protect, upload.single('photo'), upsertMyProfile);
router.put('/:id', protect, upload.single('photo'), updateProfileById);

module.exports = router;

