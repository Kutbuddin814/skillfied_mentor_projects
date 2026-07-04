const express = require("express");

const router = express.Router();

const {
  createProject,
  getProjects,
  deleteProject,
} = require("../controllers/projectController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

router.post(
  "/",
  protect,
  adminOnly,
  createProject
);

router.get("/", protect, getProjects);
router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteProject
);

module.exports = router;