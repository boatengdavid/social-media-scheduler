const express = require("express");
const router = express.Router();

const { createPost, schedulePost } = require("../Controllers/postcontroller");

// Create a new post
router.post("/create", createPost);

// Schedule a post
router.post("/schedule", schedulePost);

module.exports = router;
