const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const todoRoutes = require("./routes/ToDoRoutes.js");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Default Route
app.get("/", (req, res) => {
    res.send("Todo Backend is Running");
});

// Todo Routes
app.use("/api/todos", todoRoutes);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});