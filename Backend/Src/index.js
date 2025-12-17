const express = require("express");
const app = express();

// Middleware
app.use(express.json());

// Import routes
const authRoutes = require("./Routes/authRoutes");
const postRoutes = require("./Routes/postRoutes");
const mediaRoutes = require("./Routes/mediaRoutes");

// Import scheduler
const { runScheduler } = require("./Jobs/scheduler");

// Use routes
app.use("/auth", authRoutes);
app.use("/posts", postRoutes);
app.use("/media", mediaRoutes);

// Start scheduler
runScheduler(); // ✅ START SCHEDULER ONCE

const PORT = 5000;
app.get("/health", (req, res) => {
  res.json({ status: "Backend is running 🚀" });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
