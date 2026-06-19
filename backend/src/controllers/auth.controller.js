const authService = require('../services/auth.service');
const { sendSuccess, sendCreated } = require('../utils/response');
const logger = require('../utils/logger');

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  path: '/',
};

/**
 * POST /api/auth/register
 */
const register = async (req, res) => {
  const { user, token } = await authService.register(req.body);

  logger.info('User registered', { userId: user.id, email: user.email });

  res.cookie('token', token, COOKIE_OPTIONS);
  return sendCreated(res, { user, token }, 'Registration successful.');
};

/**
 * POST /api/auth/login
 */
const login = async (req, res) => {
  const { user, token } = await authService.login(req.body);

  logger.info('User logged in', { userId: user.id });

  res.cookie('token', token, COOKIE_OPTIONS);
  return sendSuccess(res, { user, token }, 'Login successful.');
};

/**
 * POST /api/auth/logout
 */
const logout = async (req, res) => {
  res.clearCookie('token', { path: '/' });
  return sendSuccess(res, null, 'Logged out successfully.');
};

/**
 * GET /api/auth/me
 */
const getMe = async (req, res) => {
  const profile = await authService.getProfile(req.user.id);
  return sendSuccess(res, { user: profile });
};

/**
 * PUT /api/auth/me
 */
const updateMe = async (req, res) => {
  const profile = await authService.updateProfile(req.user.id, req.body);
  return sendSuccess(res, { user: profile }, 'Profile updated successfully.');
};

/**
 * PUT /api/auth/password
 */
const updatePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    const error = new Error('Both current and new passwords are required.');
    error.statusCode = 400;
    throw error;
  }
  
  await authService.updatePassword(req.user.id, currentPassword, newPassword);
  return sendSuccess(res, null, 'Password updated successfully.');
};

module.exports = { register, login, logout, getMe, updateMe, updatePassword };
