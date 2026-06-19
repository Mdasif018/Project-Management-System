const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

/**
 * Create a new project for the authenticated user
 */
const createProject = async (userId, data) => {
  const project = await prisma.project.create({
    data: {
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : null,
      endDate: data.endDate ? new Date(data.endDate) : null,
      userId,
    },
    include: { _count: { select: { tasks: true } } },
  });

  return project;
};

/**
 * Get all projects for a user with search, filters, pagination, and sorting
 */
const getProjects = async (userId, { page, limit, search, status, sortBy, sortOrder }) => {
  const skip = (page - 1) * limit;

  const where = { userId };

  if (search) {
    where.name = { contains: search, mode: 'insensitive' };
  }

  if (status) {
    where.status = status;
  }

  const [projects, total] = await Promise.all([
    prisma.project.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
      include: {
        _count: { select: { tasks: true } },
        tasks: {
          select: { status: true },
        },
      },
    }),
    prisma.project.count({ where }),
  ]);

  // Enrich projects with task stats
  const enrichedProjects = projects.map((project) => {
    const taskStats = {
      total: project.tasks.length,
      completed: project.tasks.filter((t) => t.status === 'COMPLETED').length,
      pending: project.tasks.filter((t) => t.status === 'PENDING').length,
      inProgress: project.tasks.filter((t) => t.status === 'IN_PROGRESS').length,
    };
    const { tasks, _count, ...rest } = project;
    return { ...rest, taskStats };
  });

  return {
    projects: enrichedProjects,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

/**
 * Get project by ID with ownership check
 */
const getProjectById = async (projectId, userId) => {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      tasks: {
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          status: true,
          priority: true,
          dueDate: true,
          createdAt: true,
        },
      },
      _count: { select: { tasks: true } },
    },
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

  return project;
};

/**
 * Update a project with ownership check
 */
const updateProject = async (projectId, userId, data) => {
  // Ownership check
  const existing = await prisma.project.findUnique({ where: { id: projectId } });

  if (!existing) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }

  if (existing.userId !== userId) {
    const error = new Error('You do not have access to this project.');
    error.statusCode = 403;
    throw error;
  }

  const updateData = { ...data };
  if (data.startDate !== undefined) {
    updateData.startDate = data.startDate ? new Date(data.startDate) : null;
  }
  if (data.endDate !== undefined) {
    updateData.endDate = data.endDate ? new Date(data.endDate) : null;
  }

  const project = await prisma.project.update({
    where: { id: projectId },
    data: updateData,
    include: { _count: { select: { tasks: true } } },
  });

  return project;
};

/**
 * Delete a project with ownership check
 */
const deleteProject = async (projectId, userId) => {
  const existing = await prisma.project.findUnique({ where: { id: projectId } });

  if (!existing) {
    const error = new Error('Project not found.');
    error.statusCode = 404;
    throw error;
  }

  if (existing.userId !== userId) {
    const error = new Error('You do not have access to this project.');
    error.statusCode = 403;
    throw error;
  }

  await prisma.project.delete({ where: { id: projectId } });

  return { message: 'Project deleted successfully.' };
};

/**
 * Sync project status based on task statuses
 */
const syncProjectStatus = async (projectId) => {
  const tasks = await prisma.task.findMany({
    where: { projectId },
    select: { status: true },
  });

  if (tasks.length === 0) return;

  const allCompleted = tasks.every((t) => t.status === 'COMPLETED');
  const anyStarted = tasks.some((t) => t.status !== 'PENDING');

  let newStatus = 'NOT_STARTED';
  if (allCompleted) {
    newStatus = 'COMPLETED';
  } else if (anyStarted) {
    newStatus = 'IN_PROGRESS';
  }

  await prisma.project.update({
    where: { id: projectId },
    data: { status: newStatus },
  });
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  syncProjectStatus,
};
