const express = require('express');
const Joi = require('joi');
const validateBody = require('../../../middleware/validateBody');
const authMiddleware = require('../../../middleware/authMiddleware');
const { register, login, refresh, logout } = require('../authController');

const router = express.Router();

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  username: Joi.string().min(3).max(30).required(),
  password: Joi.string().min(8).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const refreshSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);
router.post('/refresh', validateBody(refreshSchema), refresh);
router.post('/logout', authMiddleware, logout);

module.exports = router;
