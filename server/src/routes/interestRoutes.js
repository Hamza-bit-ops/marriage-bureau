const router = require('express').Router();
const { sendInterest, respondInterest, myInterests } = require('../controllers/interestController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/send', sendInterest);
router.put('/respond/:id', respondInterest);
router.get('/me', myInterests);

module.exports = router;

