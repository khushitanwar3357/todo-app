
const express = require("express");
const connectDB = require('./dbConfig'); 
const mongoose = require('mongoose'); 
const cors = require('cors');
const app = express();

// 1. Middlewares
app.use(cors()); 
app.use(express.json()); 

// 2. Schema
const todoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    completed: { type: Boolean, default: false }
});

const Todo = mongoose.model('Todo', todoSchema); 

// 3. GET Endpoint
app.get("/api/todos", async (req, res) => {
    try {
        const allTodos = await Todo.find({});
        return res.status(200).json({ success: true, data: allTodos });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});

// 4. POST Endpoint
app.post("/api/todos", async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title) {
            return res.status(400).json({ success: false, message: "Title is mandatory!" });
        }
        const newTodo = new Todo({ title, description });
        const savedTodo = await newTodo.save();
        return res.status(201).json({ success: true, data: savedTodo });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});

// 5. UPDATE (PUT) Endpoint
app.put("/api/todos/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid ID format." });
        }

        if (!title) {
            return res.status(400).json({ success: false, message: "Title is mandatory!" });
        }

        const updatedTodo = await Todo.findByIdAndUpdate(
            id,
            { title, description },
            { new: true, runValidators: true }
        );

        if (!updatedTodo) {
            return res.status(404).json({ success: false, message: "Task not found in DB." });
        }

        return res.status(200).json({ success: true, message: "Task successfully updated!", data: updatedTodo });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});

// 6. DELETE Endpoint
app.delete("/api/todos/:id", async (req, res) => {
    try {
        const { id } = req.params;
        
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ success: false, message: "Invalid ID format." });
        }

        const deletedTodo = await Todo.findByIdAndDelete(id);

        if (!deletedTodo) {
            return res.status(404).json({ success: false, message: "Task not found in DB." });
        }

        return res.status(200).json({ success: true, message: "Task successfully deleted!" });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});

// 7. Server Start
connectDB().then(() => {
    app.listen(5000, () => {
        console.log("Server is running on port 5000 with UPDATE and DELETE routes active!");
    });
}).catch((err) => {
    console.log("DB connection issue:", err.message);
});
