var express = require('express');
var router = express.Router();
var TaskSchema = require('../models/tasks');

const DATABASE = process.env.DATABASE;

let tasks = [];

router.get('/getTasks', async function(req, res, next) {

    try {
        if (DATABASE === 'MONGODB') {
            let response = await TaskSchema.find({});
            return res.status(200).json(response);
        }

    } catch (err) {
        res.status(500).json({
            error: err.message || "Error fetching tasks"
        });
    }
});

router.post('/addTask', async function(req, res, next) {

    console.log('POST /addTask - req.body:', req.body);
    console.log('DATABASE:', DATABASE);

    if(req.body && req.body.name && req.body.description && req.body.dueDate){

        try {

            req.body.dueDate = new Date(req.body.dueDate);
            console.log('Converted dueDate:', req.body.dueDate);

            // Eliminar _id si viene del frontend (Mongoose lo genera automáticamente)
            delete req.body._id;

            // MONGODB
            if (DATABASE === 'MONGODB') {

                let task = new TaskSchema(req.body);
                console.log('Task object:', task);

                let response = await task.save();

                return res.status(200).json(response);

            }

        } catch (err) {

            console.error('Error saving task:', err);
            res.status(500).json({
                error: err.message || "Error saving task"
            });

        }

    } else {

        res.status(400).json({
            error: "Missing required fields: name, description, dueDate"
        });

    }

});

router.delete('/removeTask/:id', async function(req, res, next) {

    if(req.params && req.params.id){

        let id = req.params.id;

        try {

            // MONGODB
            if (DATABASE === 'MONGODB') {

                await TaskSchema.findByIdAndDelete(id);

                return res.status(200).json({
                    message: "Task removed successfully"
                });

            }

        } catch (err) {

            res.status(500).json({
                error: err.message || "Error removing task"
            });

        }

    } else {

        res.status(400).json({
            error: "Missing required fields: id"
        });

    }

});

module.exports = router;