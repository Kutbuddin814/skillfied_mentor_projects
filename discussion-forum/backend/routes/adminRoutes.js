const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getAllUsers,
  updateUserRole,
  deleteUser,
} = require("../controllers/adminController");

// Get all users
router.get(
  "/users",
  protect,
  authorize("admin"),
  getAllUsers
);

// Update role
router.put(
  "/users/:id/role",
  protect,
  authorize("admin"),
  updateUserRole
);

// Delete user
router.delete(
  "/users/:id",
  protect,
  authorize("admin"),
  deleteUser
);

module.exports = router;