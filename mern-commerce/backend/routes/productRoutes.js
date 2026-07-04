const express = require("express");

const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require(
  "../controllers/productController"
);
const auth =
require("../middleware/authMiddleware");
const admin =
require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/", getProducts);

router.get("/:id", getProduct);
router.post(
  "/",
  auth,
  admin,
  createProduct
);

router.put(
  "/:id",
  auth,
  admin,
  updateProduct
);

router.delete(
  "/:id",
  auth,
  admin,
  deleteProduct
);

module.exports = router;