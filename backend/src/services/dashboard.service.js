const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

/**
 * Get dashboard statistics for the authenticated user
 */
const getStats = async (userId) => {
  const [
    totalProjects,
    projectsByStatus,
    totalTasks,
    tasksByStatus,
    tasksByPriority,
    recentProjects,
    recentTasks,
    upcomingTasks,
  ] = await Promise.all([
    // Total projects
    prisma.project.count({ where: { userId } }),

    // Projects grouped by status
    prisma.project.groupBy({
      by: ['status'],
      where: { userId },
      _count: { id: true },
    }),

    // Total tasks
    prisma.task.count({ where: { userId } }),

    // Tasks grouped by status
    prisma.task.groupBy({
      by: ['status'],
      where: { userId },
      _count: { id: true },
    }),

    // Tasks grouped by priority
    prisma.task.groupBy({
      by: ['priority'],
      where: { userId },
      _count: { id: true },
    }),

    // Recent 5 projects
    prisma.project.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: {
        id: true,
        name: true,
        status: true,
        createdAt: true,
        _count: { select: { tasks: true } },
      },
    }),

    // Recent 5 tasks
    prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 5,
      include: {
        project: { select: { id: true, name: true } },
      },
    }),

    // Upcoming tasks (all pending/in-progress tasks with a due date)
    prisma.task.findMany({
      where: {
        userId,
        status: { not: 'COMPLETED' },
        dueDate: {
          not: null,
          gte: new Date(new Date().setHours(0, 0, 0, 0)), // Starting from beginning of today
        },
      },
      orderBy: { dueDate: 'asc' },
      take: 5,
      include: {
        project: { select: { id: true, name: true } },
      },
    }),
  ]);

  // Convert grouped data to objects
  const projectStatusCounts = {
    NOT_STARTED: 0,
    IN_PROGRESS: 0,
    COMPLETED: 0,
  };
  projectsByStatus.forEach((ps) => {
    projectStatusCounts[ps.status] = ps._count.id;
  });

  const taskStatusCounts = {
    PENDING: 0,
    IN_PROGRESS: 0,
    COMPLETED: 0,
  };
  tasksByStatus.forEach((ts) => {
    taskStatusCounts[ts.status] = ts._count.id;
  });

  const taskPriorityCounts = {
    LOW: 0,
    MEDIUM: 0,
    HIGH: 0,
  };
  tasksByPriority.forEach((tp) => {
    taskPriorityCounts[tp.priority] = tp._count.id;
  });

  return {
    totalProjects,
    totalTasks,
    completedTasks: taskStatusCounts.COMPLETED,
    pendingTasks: taskStatusCounts.PENDING,
    inProgressTasks: taskStatusCounts.IN_PROGRESS,
    projectsInProgress: projectStatusCounts.IN_PROGRESS,
    projectsCompleted: projectStatusCounts.COMPLETED,
    projectsNotStarted: projectStatusCounts.NOT_STARTED,
    taskPriorityCounts,
    recentProjects,
    recentTasks,
    upcomingTasks,
  };
};

module.exports = { getStats };
