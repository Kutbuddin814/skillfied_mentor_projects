const express = require("express");

const router = express.Router();

const {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask,
  updateTask,
} = require("../controllers/taskController");

const protect = require("../middleware/authMiddleware");
const adminOnly =
require("../middleware/adminMiddleware");

router.post("/", protect, createTask);

router.get(
  "/:projectId",
  protect,
  getTasks
);

router.put(
  "/:id/status",
  protect,
  updateTaskStatus
);

router.put(
  "/:id",
  protect,
  updateTask
);
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteTask
);
module.exports = router;