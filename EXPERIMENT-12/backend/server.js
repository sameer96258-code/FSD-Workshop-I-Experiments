require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_ORIGIN
    ? process.env.CLIENT_ORIGIN.split(",").map(x => x.trim())
    : "http://localhost:5173"
}));

app.use(express.json());

// Health Check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Student Routes
app.use("/api/students", studentRoutes);

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://host.docker.internal/studentDB";

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log("MongoDB Connected Successfully");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.log("Error:", error.message);
    process.exit(1);
  }
}

startServer();
