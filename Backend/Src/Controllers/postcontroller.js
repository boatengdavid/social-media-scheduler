const { scheduledPosts } = require("../Jobs/scheduler");

const schedulePost = (req, res) => {
  const { caption, platform, scheduleTime } = req.body;

  if (!caption || !platform || !scheduleTime) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  scheduledPosts.push({
    caption,
    platform,
    scheduleTime,
    published: false,
  });

  res.json({
    message: "Post scheduled successfully",
  });
};

module.exports = { schedulePost };
