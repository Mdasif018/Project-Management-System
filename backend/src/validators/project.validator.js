const { z } = require('zod');

const projectStatusEnum = z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED']);

const createProjectSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: 'Project name is required' })
      .min(1, 'Project name is required')
      .max(200, 'Project name must be at most 200 characters')
      .trim(),
    description: z
      .string()
      .max(2000, 'Description must be at most 2000 characters')
      .optional()
      .default(''),
    status: projectStatusEnum.optional().default('NOT_STARTED'),
    startDate: z
      .string()
      .datetime({ message: 'Invalid date format' })
      .optional()
      .nullable(),
    endDate: z
      .string()
      .datetime({ message: 'Invalid date format' })
      .optional()
      .nullable(),
  }),
});

const updateProjectSchema = z.object({
  params: z.object({
    id: z.string({ required_error: 'Project ID is required' }),
  }),
  body: z.object({
    name: z
      .string()
      .min(1, 'Project name cannot be empty')
      .max(200, 'Project name must be at most 200 characters')
      .trim()
      .optional(),
    description: z
      .string()
      .max(2000, 'Description must be at most 2000 characters')
      .optional()
      .nullable(),
    status: projectStatusEnum.optional(),
    startDate: z
      .string()
      .datetime({ message: 'Invalid date format' })
      .optional()
      .nullable(),
    endDate: z
      .string()
      .datetime({ message: 'Invalid date format' })
      .optional()
      .nullable(),
  }),
});

const projectIdSchema = z.object({
  params: z.object({
    id: z.string({ required_error: 'Project ID is required' }),
  }),
});

const listProjectsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().optional().default(1),
    limit: z.coerce.number().int().positive().max(100).optional().default(10),
    search: z.string().optional().default(''),
    status: projectStatusEnum.optional(),
    sortBy: z.enum(['name', 'createdAt', 'startDate', 'endDate', 'status']).optional().default('createdAt'),
    sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
  }),
});

module.exports = {
  createProjectSchema,
  updateProjectSchema,
  projectIdSchema,
  listProjectsSchema,
};
