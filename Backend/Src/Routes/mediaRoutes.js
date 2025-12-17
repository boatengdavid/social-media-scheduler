const express = require("express");
const router = express.Router();

// Media routes (placeholders)
router.post("/upload", (req, res) => {
  res.json({ message: "Media upload route works" });
});

router.post("/thumbnail", (req, res) => {
  res.json({ message: "Thumbnail selection route works" });
});

module.exports = router;
