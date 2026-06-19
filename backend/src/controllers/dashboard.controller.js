const dashboardService = require('../services/dashboard.service');
const { sendSuccess } = require('../utils/response');

/**
 * GET /api/dashboard/stats
 */
const getStats = async (req, res) => {
  const stats = await dashboardService.getStats(req.user.id);
  return sendSuccess(res, { stats });
};

module.exports = { getStats };
