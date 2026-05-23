const express = require('express');
const authMiddleware = require('../../../middleware/authMiddleware');
const { list, readOne, readAll } = require('../notificationController');
const router = express.Router();
router.use(authMiddleware);
router.get('/', list);
router.patch('/read-all', readAll);
router.patch('/:id/read', readOne);
module.exports = router;
