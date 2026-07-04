const express =
  require("express");

const {
  createOrder,
} = require(
  "../controllers/paymentController"
);

const auth =
  require(
    "../middleware/authMiddleware"
  );

const router =
  express.Router();

router.post(
  "/create-order",
  auth,
  createOrder
);

module.exports =
  router;