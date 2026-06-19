const { sendValidationError } = require('../utils/response');

/**
 * Zod validation middleware factory
 * Validates request body, query, and params against provided schemas
 */
const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      return sendValidationError(res, errors);
    }

    // Replace with validated & coerced data
    req.body = result.data.body ?? req.body;
    req.query = result.data.query ?? req.query;
    req.params = result.data.params ?? req.params;

    next();
  };
};

module.exports = { validate };
