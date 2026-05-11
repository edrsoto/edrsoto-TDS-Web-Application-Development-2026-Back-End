var express = require('express');
var router = express.Router();

let tasks = [];

router.get('/getTasks', function(req, res, next) {
  res.status(200).json(tasks);
});

router.post('/addTask', function(req, res, next) {
    const { name, description, dueDate } = req.body;
    if (name && name.trim() !== '' && description && description.trim() !== '' && dueDate && dueDate.trim() !== '') {
        const newTask = {
            id: Date.now() + Math.floor(Math.random() * 1000) + 1,
            name,
            description,
            dueDate
        };
        tasks.push(newTask);
        res.status(200).json(newTask);
    } else {
        res.status(400).json({ error: 'Missing required fields' });
    }
});

router.delete('/removeTask/:id', function(req, res, next) {
    if (req.params && req.params.id && !isNaN(req.params.id)) {
        const taskId = parseInt(req.params.id);
        tasks = tasks.filter(task => task.id !== taskId);
        res.status(200).json({ message: `Task with id ${taskId} removed successfully` });
    } else {
        res.status(400).json({ error: 'Invalid task ID' });
    }
});

module.exports = router;