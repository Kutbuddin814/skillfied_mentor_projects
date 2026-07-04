const express = require("express");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {
  followUser,
  getUsers,
} = require("../controllers/userController");

router.put(
  "/follow/:id",
  authMiddleware,
  followUser
);
router.get(
  "/",
  authMiddleware,
  getUsers
);

module.exports = router;