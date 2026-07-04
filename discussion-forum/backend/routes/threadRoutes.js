const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  createThread,
  getAllThreads,
  getThreadById,
  updateThread,
  deleteThread,
} = require("../controllers/threadController");

// Public Routes
router.get("/", getAllThreads);
router.get("/:id", getThreadById);

// Protected Routes
router.post("/", protect, createThread);

router.put("/:id", protect, updateThread);

// Owner OR Admin OR Moderator (checked in controller)
router.delete("/:id", protect, deleteThread);

module.exports = router;  