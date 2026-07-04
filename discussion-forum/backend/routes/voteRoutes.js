const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const { voteThread } = require("../controllers/voteController");

router.post("/:id", protect, voteThread);

module.exports = router;