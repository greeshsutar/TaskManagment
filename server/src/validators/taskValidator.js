const { body, query } = require('express-validator');
const { TASK_STATUS, TASK_PRIORITY } = require('../models/Task');

const createTaskRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 200 }),
  body('description').optional().trim().isLength({ max: 2000 }),
  body('status').optional().isIn(TASK_STATUS).withMessage('Invalid status'),
  body('priority').optional().isIn(TASK_PRIORITY).withMessage('Invalid priority'),
  body('dueDate').optional({ values: 'null' }).isISO8601().withMessage('Invalid due date'),
];

const updateTaskRules = [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty').isLength({ max: 200 }),
  body('description').optional().trim().isLength({ max: 2000 }),
  body('status').optional().isIn(TASK_STATUS).withMessage('Invalid status'),
  body('priority').optional().isIn(TASK_PRIORITY).withMessage('Invalid priority'),
  body('dueDate').optional({ values: 'null' }).isISO8601().withMessage('Invalid due date'),
];

const listTasksRules = [
  query('status').optional().isIn(TASK_STATUS).withMessage('Invalid status filter'),
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  query('sort')
    .optional()
    .isIn(['createdAt', '-createdAt', 'dueDate', '-dueDate', 'priority', '-priority'])
    .withMessage('Invalid sort field'),
];

module.exports = { createTaskRules, updateTaskRules, listTasksRules };
