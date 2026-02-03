const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const gameRoutes = require("./routes/gameRoutes");

const app = express();

// ✅ Middlewares FIRST
app.use(cors());
app.use(express.json());         // 👈 αυτό πρέπει να είναι πριν τα routes
app.use(morgan("dev"));

// ✅ Routes AFTER
app.use("/auth", authRoutes);
app.use("/games", gameRoutes);

// Test route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Video Games API is running",
  });
});

module.exports = app;
