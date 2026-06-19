const tasksService = require('../services/tasks.service');
const { sendSuccess, sendCreated } = require('../utils/response');
const logger = require('../utils/logger');

/**
 * POST /api/tasks
 */
const createTask = async (req, res) => {
  const task = await tasksService.createTask(req.user.id, req.body);
  logger.info('Task created', { taskId: task.id, userId: req.user.id });
  return sendCreated(res, { task }, 'Task created successfully.');
};

/**
 * GET /api/tasks
 */
const getTasks = async (req, res) => {
  const result = await tasksService.getTasks(req.user.id, req.query);
  return sendSuccess(res, result);
};

/**
 * GET /api/projects/:projectId/tasks
 */
const getProjectTasks = async (req, res) => {
  const result = await tasksService.getProjectTasks(
    req.user.id,
    req.params.projectId,
    req.query
  );
  return sendSuccess(res, result);
};

/**
 * GET /api/tasks/:id
 */
const getTaskById = async (req, res) => {
  const task = await tasksService.getTaskById(req.params.id, req.user.id);
  return sendSuccess(res, { task });
};

/**
 * PUT /api/tasks/:id
 */
const updateTask = async (req, res) => {
  const task = await tasksService.updateTask(req.params.id, req.user.id, req.body);
  logger.info('Task updated', { taskId: task.id, userId: req.user.id });
  return sendSuccess(res, { task }, 'Task updated successfully.');
};

/**
 * PATCH /api/tasks/:id/complete
 */
const completeTask = async (req, res) => {
  const task = await tasksService.completeTask(req.params.id, req.user.id);
  logger.info('Task completed', { taskId: task.id, userId: req.user.id });
  return sendSuccess(res, { task }, 'Task marked as completed.');
};

/**
 * DELETE /api/tasks/:id
 */
const deleteTask = async (req, res) => {
  await tasksService.deleteTask(req.params.id, req.user.id);
  logger.info('Task deleted', { taskId: req.params.id, userId: req.user.id });
  return sendSuccess(res, null, 'Task deleted successfully.');
};

module.exports = {
  createTask,
  getTasks,
  getProjectTasks,
  getTaskById,
  updateTask,
  completeTask,
  deleteTask,
};
