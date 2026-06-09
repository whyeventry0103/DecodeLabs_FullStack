const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { validateTask } = require('../middleware/validator');

router.get('/', taskController.getAllTasks); // checked this 
router.get('/:id', taskController.getTaskById); // checked this
router.post('/', validateTask, taskController.createTask); // checked this 
router.put('/:id', validateTask, taskController.updateTask); // checked this
router.patch('/:id/toggle', taskController.toggleTaskStatus); // checked this
router.delete('/:id', taskController.deleteTask); // checked this 

module.exports = router;
