const router = require('express').Router();
const { sendMessage, getMessages, getConversations } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/conversations', getConversations);
router.post('/send', sendMessage);
router.get('/:userId', getMessages);

module.exports = router;

