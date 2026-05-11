var express = require('express');
var router = express.Router();

let goals = [];

router.get('/getGoals', function(req, res) {
  res.status(200).json(goals);
});

router.post('/addGoal', function(req, res) {
    const { name, description, dueDate } = req.body;
    if(name && description && dueDate) {
    const newGoal = {
        id: Date.now() + Math.floor(Math.random() * 1000) + 1,
        name,
        description,
        dueDate
    };
    goals.push(newGoal);
    res.status(200).json(newGoal);
    } else {
        res.status(400).json({ error: 'Missing required fields' });
    }
});

router.delete('/removeGoal/:id', function(req, res) {
    if (req.params && req.params.id && !isNaN(parseInt(req.params.id))) {
        const goalId = parseInt(req.params.id);
        goals = goals.filter(goal => goal.id !== goalId);
        res.status(200).json({ message: `Goal with id ${goalId} removed successfully` });
    } else {
        res.status(400).json({ error: 'Invalid goal ID' });
    }
});

module.exports = router;