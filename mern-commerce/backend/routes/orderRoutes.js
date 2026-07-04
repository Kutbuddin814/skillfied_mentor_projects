const express = require("express");

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require(
  "../controllers/orderController"
);

const auth = require(
  "../middleware/authMiddleware"
);
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

router.post(
  "/",
  auth,
  createOrder
);

router.get(
  "/myorders",
  auth,
  getMyOrders
);

router.get(
  "/admin",
  auth,
  admin,
  getAllOrders
);

router.put(
  "/admin/:id",
  auth,
  admin,
  updateOrderStatus
);

module.exports = router;