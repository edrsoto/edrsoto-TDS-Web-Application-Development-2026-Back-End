var express = require('express');
var router = express.Router();

let tasks = [];

router.get('/getTasks', function(req, res, next) {
  res.json(tasks);
});

router.post('/addTask', function(req, res, next) {
    let timestamp = Date.now() + Math.random();
    if (req.body && req.body.name && req.body.name.trim() === '' && req.body.description && req.body.description.trim() === '' && req.body.dueDate && req.body.dueDate.trim() === '') {
        req.body.id = timestamp;
        tasks.push(req.body);
    }
    res.json(tasks);
});

router.delete('/deleteTask/:id', function(req, res, next) {
    if (req.params && req.params.id) {
        let id = req.params.id;
        tasks = tasks.filter(task => task.id !== id);
        res.json(tasks);
    } else {
        res.json([{}]);
    }
});

module.exports = router;