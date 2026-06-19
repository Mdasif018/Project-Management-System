const { PrismaClient } = require('@prisma/client');
const { verifyToken } = require('../utils/jwt');
const { sendUnauthorized } = require('../utils/response');
const logger = require('../utils/logger');

const prisma = new PrismaClient();

/**
 * Authentication middleware - verifies JWT from cookie or Authorization header
 */
const authenticate = async (req, res, next) => {
  try {
    let token = null;

    // Check cookie first
    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }
    // Fallback to Authorization header
    else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return sendUnauthorized(res, 'Authentication required. Please log in.');
    }

    const decoded = verifyToken(token);

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        fullName: true,
        email: true,
        createdAt: true,
      },
    });

    if (!user) {
      return sendUnauthorized(res, 'User no longer exists.');
    }

    req.user = user;
    next();
  } catch (error) {
    logger.warn('Authentication failed', { error: error.message });
    return sendUnauthorized(res, 'Invalid or expired token.');
  }
};

module.exports = { authenticate };
