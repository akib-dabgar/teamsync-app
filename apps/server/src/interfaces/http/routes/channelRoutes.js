const express = require('express');
const Joi = require('joi');
const validateBody = require('../../../middleware/validateBody');
const authMiddleware = require('../../../middleware/authMiddleware');
const { createChannel, listChannels, joinChannel, getMessages } = require('../channelController');

const router = express.Router();

const createChannelSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  description: Joi.string().max(200).optional().allow(''),
  isPrivate: Joi.boolean().optional(),
});

router.use(authMiddleware);
router.post('/', validateBody(createChannelSchema), createChannel);
router.get('/', listChannels);
router.post('/:id/join', joinChannel);
router.get('/:id/messages', getMessages);

module.exports = router;
