const express = require('express');
const authMiddleware = require('../../../middleware/authMiddleware');
const { listUsers, getMe } = require('../userController');
const router = express.Router();
router.use(authMiddleware);
router.get('/me', getMe);
router.get('/', listUsers);
module.exports = router;
