const express = require('express');
const router = express.Router();
const projectsController = require('../controllers/projects.controller');
const tasksController = require('../controllers/tasks.controller');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const {
  createProjectSchema,
  updateProjectSchema,
  projectIdSchema,
  listProjectsSchema,
} = require('../validators/project.validator');
const { projectTasksSchema } = require('../validators/task.validator');

// All routes require authentication
router.use(authenticate);

router.get('/', validate(listProjectsSchema), projectsController.getProjects);
router.post('/', validate(createProjectSchema), projectsController.createProject);
router.get('/:id', validate(projectIdSchema), projectsController.getProjectById);
router.put('/:id', validate(updateProjectSchema), projectsController.updateProject);
router.delete('/:id', validate(projectIdSchema), projectsController.deleteProject);

// Project tasks
router.get('/:projectId/tasks', validate(projectTasksSchema), tasksController.getProjectTasks);

module.exports = router;
