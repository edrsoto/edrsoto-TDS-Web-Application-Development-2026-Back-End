var express = require('express');
var router = express.Router();
var GoalSchema = require('../models/goals');

const DATABASE = process.env.DATABASE;

let goals = [];

router.get('/getGoals', async function(req, res, next) {

    try {
        if (DATABASE === 'MONGODB') {
            let response = await GoalSchema.find({});
            return res.status(200).json(response);
        }
        
    } catch (err) {
        res.status(500).json({
            error: err.message || "Error fetching goals"
        });
    }
});

router.post('/addGoal', async function(req, res, next) {

    if(req.body && req.body.name && req.body.description && req.body.dueDate){

        try {

            req.body.dueDate = new Date(req.body.dueDate);

            // Eliminar _id si viene del frontend (Mongoose lo genera automáticamente)
            delete req.body._id;

            // MONGODB
            if (DATABASE === 'MONGODB') {

                let goal = new GoalSchema(req.body);

                let response = await goal.save();

                return res.status(200).json(response);

            }

        } catch (err) {

            res.status(500).json({
                error: err.message || "Error saving goal"
            });

        }

    } else {

        res.status(400).json({
            error: "Missing required fields: name, description, dueDate"
        });

    }

});


router.delete('/removeGoal/:id', async function(req, res, next) {

    if(req.params && req.params.id){

        let id = req.params.id;

        try {

            // MONGODB
            if (DATABASE === 'MONGODB') {

                await GoalSchema.findByIdAndDelete(id);

                return res.status(200).json({
                    message: "Goal removed successfully"
                });

            }

        } catch (err) {

            res.status(500).json({
                error: err.message || "Error removing goal"
            });

        }

    } else {

        res.status(400).json({
            error: "Missing required fields: id"
        });

    }

});

module.exports = router;