const express = require("express");
const router = express.Router();

const Todo = require("../models/Todo");

// POST - Add New Todo
router.post("/", async (req, res) => {
    try {
        const { title, description } = req.body;

        const newTodo = new Todo({
            title,
            description
        });

        await newTodo.save();

        res.status(201).json({
            message: "Todo added successfully",
            data: newTodo
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET - Display All Todos
router.get("/", async (req, res) => {
    try {
        const todos = await Todo.find();

        res.status(200).json(todos);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET - Display Single Todo
router.get("/:id", async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json(todo);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// PUT - Update Todo
router.put("/:id", async (req, res) => {
    try {
        const updatedTodo = await Todo.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json({
            message: "Todo updated successfully",
            data: updatedTodo
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Update Todo Completion Status
router.put("/complete/:id", async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        todo.completed = !todo.completed;

        await todo.save();

        res.status(200).json({
            message: "Status updated successfully",
            data: todo
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// DELETE - Delete Todo
router.delete("/:id", async (req, res) => {
    try {
        const deletedTodo = await Todo.findByIdAndDelete(req.params.id);

        if (!deletedTodo) {
            return res.status(404).json({
                message: "Todo not found"
            });
        }

        res.status(200).json({
            message: "Todo deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;