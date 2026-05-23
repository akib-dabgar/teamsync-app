const express = require('express');
const authMiddleware = require('../../../middleware/authMiddleware');
const { listConversations, startConversation, getMessages, markRead } = require('../dmController');
const router = express.Router();

router.use(authMiddleware);
router.get('/', listConversations);
router.post('/start', startConversation);
router.get('/:id/messages', getMessages);
router.patch('/:id/read', markRead);

module.exports = router;
