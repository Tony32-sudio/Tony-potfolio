const express = require('express');
const router = express.Router();
const {
  getMessages,
  getMessage,
  createMessage,
  replyToMessage,
  markAsRead,
  deleteMessage,
  getMessageStats
} = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getMessages);
router.get('/stats', protect, getMessageStats);
router.get('/:id', protect, getMessage);
router.post('/', createMessage);
router.put('/:id/reply', protect, replyToMessage);
router.put('/:id/read', protect, markAsRead);
router.delete('/:id', protect, deleteMessage);

module.exports = router;
