const express = require('express');
const router = express.Router();
const tasksController = require('../controllers/tasks.controller');
const { authenticate } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const {
  createTaskSchema,
  updateTaskSchema,
  taskIdSchema,
  listTasksSchema,
} = require('../validators/task.validator');

// All routes require authentication
router.use(authenticate);

router.get('/', validate(listTasksSchema), tasksController.getTasks);
router.post('/', validate(createTaskSchema), tasksController.createTask);
router.get('/:id', validate(taskIdSchema), tasksController.getTaskById);
router.put('/:id', validate(updateTaskSchema), tasksController.updateTask);
router.delete('/:id', validate(taskIdSchema), tasksController.deleteTask);
router.patch('/:id/complete', validate(taskIdSchema), tasksController.completeTask);

module.exports = router;
