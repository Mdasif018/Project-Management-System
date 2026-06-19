const { PrismaClient } = require('@prisma/client');
const projectsService = require('./projects.service');

const prisma = new PrismaClient();

/**
 * Create a new task (must verify project belongs to user)
 */
const createTask = async (userId, data) => {
  // Verify project belongs to user
  const project = await prisma.project.findUnique({
    where: { id: data.projectId },
  });

  if (!project) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }

  if (project.userId !== userId) {
    const error = new Error('You do not have access to this project.');
    error.statusCode = 403;
    throw error;
  }

  const task = await prisma.task.create({
    data: {
      name: data.name,
      description: data.description || '',
      priority: data.priority,
      status: data.status,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      projectId: data.projectId,
      userId,
    },
    include: {
      project: {
        select: { id: true, name: true },
      },
    },
  });

  // Sync project status
  await projectsService.syncProjectStatus(task.projectId);

  return task;
};

/**
 * Get all tasks for the current user with search, filters, pagination
 */
const getTasks = async (userId, { page, limit, search, status, priority, sortBy, sortOrder }) => {
  const skip = (page - 1) * limit;

  const where = { userId };

  if (search) {
    where.name = { contains: search, mode: 'insensitive' };
  }
  if (status) {
    where.status = status;
  }
  if (priority) {
    where.priority = priority;
  }

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        project: { select: { id: true, name: true } },
      },
    }),
    prisma.task.count({ where }),
  ]);

  return {
    tasks,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

/**
 * Get tasks for a specific project
 */
const getProjectTasks = async (userId, projectId, { page, limit, search, status, priority, sortBy, sortOrder }) => {
  // Verify project belongs to user
  const project = await prisma.project.findUnique({ where: { id: projectId } });

  if (!project) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }

  if (project.userId !== userId) {
    const error = new Error('You do not have access to this project.');
    error.statusCode = 403;
    throw error;
  }

  const skip = (page - 1) * limit;
  const where = { projectId, userId };

  if (search) {
    where.name = { contains: search, mode: 'insensitive' };
  }
  if (status) {
    where.status = status;
  }
  if (priority) {
    where.priority = priority;
  }

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        project: { select: { id: true, name: true } },
      },
    }),
    prisma.task.count({ where }),
  ]);

  return {
    tasks,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  };
};

/**
 * Get task by ID with ownership check
 */
const getTaskById = async (taskId, userId) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
    include: {
      project: { select: { id: true, name: true } },
    },
  });

  if (!task) {
    const error = new Error('Task not found.');
    error.statusCode = 404;
    throw error;
  }

  if (task.userId !== userId) {
    const error = new Error('You do not have access to this task.');
    error.statusCode = 403;
    throw error;
  }

  return task;
};

/**
 * Update a task with ownership check
 */
const updateTask = async (taskId, userId, data) => {
  const existing = await prisma.task.findUnique({ where: { id: taskId } });

  if (!existing) {
    const error = new Error('Task not found.');
    error.statusCode = 404;
    throw error;
  }

  if (existing.userId !== userId) {
    const error = new Error('You do not have access to this task.');
    error.statusCode = 403;
    throw error;
  }

  const updateData = { ...data };
  if (data.dueDate !== undefined) {
    updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;
  }

  const task = await prisma.task.update({
    where: { id: taskId },
    data: updateData,
    include: {
      project: { select: { id: true, name: true } },
    },
  });

  // Sync project status
  await projectsService.syncProjectStatus(task.projectId);

  return task;
};

/**
 * Mark task as completed
 */
const completeTask = async (taskId, userId) => {
  const existing = await prisma.task.findUnique({ where: { id: taskId } });

  if (!existing) {
    const error = new Error('Task not found.');
    error.statusCode = 404;
    throw error;
  }

  if (existing.userId !== userId) {
    const error = new Error('You do not have access to this task.');
    error.statusCode = 403;
    throw error;
  }

  const task = await prisma.task.update({
    where: { id: taskId },
    data: { status: 'COMPLETED' },
    include: {
      project: { select: { id: true, name: true } },
    },
  });

  // Sync project status
  await projectsService.syncProjectStatus(task.projectId);

  return task;
};

/**
 * Delete a task with ownership check
 */
const deleteTask = async (taskId, userId) => {
  const existing = await prisma.task.findUnique({ where: { id: taskId } });

  if (!existing) {
    const error = new Error('Task not found.');
    error.statusCode = 404;
    throw error;
  }

  if (existing.userId !== userId) {
    const error = new Error('You do not have access to this task.');
    error.statusCode = 403;
    throw error;
  }

  await prisma.task.delete({ where: { id: taskId } });

  // Sync project status using the cached projectId
  await projectsService.syncProjectStatus(existing.projectId);

  return { message: 'Task deleted successfully.' };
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
