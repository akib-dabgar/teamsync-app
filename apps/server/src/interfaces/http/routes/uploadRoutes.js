const express = require('express');
const authMiddleware = require('../../../middleware/authMiddleware');
const { upload } = require('../../../infrastructure/storage/fileStorage');
const { uploadFile } = require('../uploadController');
const router = express.Router();
router.use(authMiddleware);
router.post('/', upload.single('file'), uploadFile);
module.exports = router;
