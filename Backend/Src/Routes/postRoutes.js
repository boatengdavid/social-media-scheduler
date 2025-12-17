const express = require("express");
const router = express.Router();

const { schedulePost } = require("../Controllers/postcontroller");

router.post("/schedule", schedulePost);

module.exports = router;
