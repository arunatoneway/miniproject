const express = require("express");
const {
  placeOrder,
  getUserOrders,
  getRestaurantOrders,
} = require("../controllers/orderController");
const { verifyToken, verifyRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/place", verifyToken, placeOrder);
router.get("/user", verifyToken, verifyRole("user"), getUserOrders);
router.get("/restaurant", verifyToken, verifyRole("restaurant"), getRestaurantOrders);

module.exports = router;
