// In-memory storage for posts
const posts = [];

// Create a new post
exports.createPost = (req, res) => {
  const { caption, platform, mediaType } = req.body;

  const newPost = {
    id: Date.now().toString(),
    caption,
    platform,
    mediaType,
    scheduledTime: null,
    status: "created",
    retries: 0,
    error: null,
  };

  posts.push(newPost);

  res.json({
    message: "Post created successfully",
    post: newPost,
  });
};

// SCHEDULE POST
exports.schedulePost = (req, res) => {
  const { postId, scheduledTime } = req.body;

  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  post.scheduledTime = new Date(scheduledTime);
  post.status = "scheduled";

  res.json({
    message: "Post scheduled successfully",
    post,
  });
};

// GET ALL POSTS
exports.getAllPosts = (req, res) => {
  res.json(posts);
};

// EXPORT POSTS FOR SCHEDULER
exports.posts = posts;

const { createPost, schedulePost } = require("../Controllers/postcontroller");
