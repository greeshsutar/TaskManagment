const express = require('express');
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const validate = require('../middleware/validateMiddleware');
const { createTaskRules, updateTaskRules, listTasksRules } = require('../validators/taskValidator');

const router = express.Router();

router.use(protect);

router.get('/', listTasksRules, validate, getTasks);
router.get('/:id', getTaskById);
router.post('/', createTaskRules, validate, createTask);
router.patch('/:id', updateTaskRules, validate, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
