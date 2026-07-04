const express = require("express");
const router = express.Router();

const {
    createPost,
    getPosts,
    likePost,   
    getUserPosts,
    commentPost // 1. Added the imported comment controller function here
} = require("../controllers/postController");

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Create a new post
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  createPost
);

// Get all timeline posts
router.get("/", authMiddleware, getPosts);

// Toggle a post like statement
router.put(
  "/:id/like",
  authMiddleware,
  likePost
);

// Fetch posts belonging to a specific user profile
router.get(
  "/user/:id",
  authMiddleware,
  getUserPosts
);

// 2. ADDED COMMENT ROUTE: Handlers incoming requests to /posts/:id/comment
router.put(
  "/:id/comment",
  authMiddleware,
  commentPost
);

module.exports = router;