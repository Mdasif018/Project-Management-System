const projectsService = require('../services/projects.service');
const { sendSuccess, sendCreated } = require('../utils/response');
const logger = require('../utils/logger');

/**
 * POST /api/projects
 */
const createProject = async (req, res) => {
  const project = await projectsService.createProject(req.user.id, req.body);
  logger.info('Project created', { projectId: project.id, userId: req.user.id });
  return sendCreated(res, { project }, 'Project created successfully.');
};

/**
 * GET /api/projects
 */
const getProjects = async (req, res) => {
  const result = await projectsService.getProjects(req.user.id, req.query);
  return sendSuccess(res, result);
};

/**
 * GET /api/projects/:id
 */
const getProjectById = async (req, res) => {
  const project = await projectsService.getProjectById(req.params.id, req.user.id);
  return sendSuccess(res, { project });
};

/**
 * PUT /api/projects/:id
 */
const updateProject = async (req, res) => {
  const project = await projectsService.updateProject(req.params.id, req.user.id, req.body);
  logger.info('Project updated', { projectId: project.id, userId: req.user.id });
  return sendSuccess(res, { project }, 'Project updated successfully.');
};

/**
 * DELETE /api/projects/:id
 */
const deleteProject = async (req, res) => {
  await projectsService.deleteProject(req.params.id, req.user.id);
  logger.info('Project deleted', { projectId: req.params.id, userId: req.user.id });
  return sendSuccess(res, null, 'Project deleted successfully.');
};

module.exports = { createProject, getProjects, getProjectById, updateProject, deleteProject };
