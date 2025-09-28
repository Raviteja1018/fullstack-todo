// server.js

const express = require("express");
const cors = require("cors");
require("dotenv").config(); // load environment variables

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const todosRouter = require("./routes/todos");
app.use("/api/todos", todosRouter);


// Root route (optional)
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
