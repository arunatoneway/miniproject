const express = require("express");
const { addToCart, getCart, removeItem } = require("../controllers/cartController");
const { verifyToken } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/add", verifyToken, addToCart);
router.get("/", verifyToken, getCart);
router.delete("/remove", verifyToken, removeItem);

module.exports = router;
