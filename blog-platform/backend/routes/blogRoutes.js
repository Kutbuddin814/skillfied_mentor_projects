const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  createBlog,
  getBlogs,
  getSingleBlog,
  updateBlog,
  deleteBlog,
} = require(
  "../controllers/blogController"
);


// CREATE BLOG
router.post(
  "/",
  authMiddleware,
  createBlog
);


// GET ALL BLOGS
router.get(
  "/",
  getBlogs
);


// GET SINGLE BLOG
router.get(
  "/:id",
  getSingleBlog
);


// UPDATE BLOG
router.put(
  "/:id",
  authMiddleware,
  updateBlog
);


// DELETE BLOG
router.delete(
  "/:id",
  authMiddleware,
  deleteBlog
);

module.exports = router;