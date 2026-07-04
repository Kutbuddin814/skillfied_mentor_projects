const express = require("express");

const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {
  register,
  login,
  refreshToken,
  logout,
  getProfile,
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.get("/refresh", refreshToken);
router.post("/logout", logout);

router.get(
  "/profile",
  authMiddleware,
  getProfile
);

module.exports = router;