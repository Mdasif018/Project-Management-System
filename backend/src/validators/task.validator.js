const { z } = require('zod');

const taskStatusEnum = z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED']);
const priorityEnum = z.enum(['LOW', 'MEDIUM', 'HIGH']);

const createTaskSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: 'Task name is required' })
      .min(1, 'Task name is required')
      .max(200, 'Task name must be at most 200 characters')
      .trim(),
    description: z
      .string()
      .max(2000, 'Description must be at most 2000 characters')
      .optional()
      .default(''),
    priority: priorityEnum.optional().default('MEDIUM'),
    status: taskStatusEnum.optional().default('PENDING'),
    dueDate: z
      .string()
      .datetime({ message: 'Invalid date format' })
      .optional()
      .nullable(),
    projectId: z.string({ required_error: 'Project ID is required' }),
  }),
});

const updateTaskSchema = z.object({
  params: z.object({
    id: z.string({ required_error: 'Task ID is required' }),
  }),
  body: z.object({
    name: z
      .string()
      .min(1, 'Task name cannot be empty')
      .max(200, 'Task name must be at most 200 characters')
      .trim()
      .optional(),
    description: z
      .string()
      .max(2000, 'Description must be at most 2000 characters')
      .optional()
      .nullable(),
    priority: priorityEnum.optional(),
    status: taskStatusEnum.optional(),
    dueDate: z
      .string()
      .datetime({ message: 'Invalid date format' })
      .optional()
      .nullable(),
  }),
});

const taskIdSchema = z.object({
  params: z.object({
    id: z.string({ required_error: 'Task ID is required' }),
  }),
});

const listTasksSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().optional().default(1),
    limit: z.coerce.number().int().positive().max(100).optional().default(10),
    search: z.string().optional().default(''),
    status: taskStatusEnum.optional(),
    priority: priorityEnum.optional(),
    sortBy: z.enum(['name', 'createdAt', 'dueDate', 'priority', 'status']).optional().default('createdAt'),
    sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
  }),
});

const projectTasksSchema = z.object({
  params: z.object({
    projectId: z.string({ required_error: 'Project ID is required' }),
  }),
  query: z.object({
    page: z.coerce.number().int().positive().optional().default(1),
    limit: z.coerce.number().int().positive().max(100).optional().default(10),
    search: z.string().optional().default(''),
    status: taskStatusEnum.optional(),
    priority: priorityEnum.optional(),
    sortBy: z.enum(['name', 'createdAt', 'dueDate', 'priority', 'status']).optional().default('createdAt'),
    sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
  }),
});

module.exports = {
  createTaskSchema,
  updateTaskSchema,
  taskIdSchema,
  listTasksSchema,
  projectTasksSchema,
};
