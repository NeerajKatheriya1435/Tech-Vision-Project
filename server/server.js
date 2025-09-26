const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

// Load environment variables
dotenv.config();

// Database connection
connectDB();

// Initialize app
const app = express();

// Middleware
app.use(express.json()); // to handle JSON data

// Routes
// const userRoutes = require("./routes/candidateRoutes");
// app.use("/api/candidate", userRoutes);
app.use(cors())
const messageRoutes = require("./routes/messageRoutes");
app.use("/api/candidate", messageRoutes);

// Default route
app.get("/", (req, res) => {
    res.send("API is running...");
});

// Server Listen
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port https://localhost:${PORT}`);
});
