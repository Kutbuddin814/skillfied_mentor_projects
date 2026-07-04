const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createReply,
  getReplies,
  acceptReply,
  updateReply,
  deleteReply,
} = require("../controllers/replyController");

// ===============================
// Get all replies of a thread
// GET /api/replies/:threadId
// ===============================
router.get("/:threadId", getReplies);

// ===============================
// Create reply
// POST /api/replies/:threadId
// ===============================
router.post("/:threadId", protect, createReply);

// ===============================
// Accept Answer
// PUT /api/replies/accept/:replyId
// ===============================
router.put("/accept/:replyId", protect, acceptReply);

// ===============================
// Update Reply
// PUT /api/replies/:replyId
// ===============================
router.put("/:replyId", protect, updateReply);

// ===============================
// Delete Reply
// DELETE /api/replies/:replyId
// ===============================
router.delete("/:replyId", protect, deleteReply);

module.exports = router;