const Order = require("../models/orderModel");
const Cart = require("../models/cartModel");
const Food = require("../models/foodModel");

exports.placeOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ userId }).populate("items.foodId");

    if (!cart || cart.items.length === 0)
      return res.status(400).json({ message: "Cart is empty" });

    const firstFood = cart.items[0].foodId;
    const restaurantId = firstFood.restaurantId;

    const totalAmount = cart.items.reduce(
      (sum, item) => sum + item.foodId.price * item.quantity,
      0
    );

    const newOrder = await Order.create({
      userId,
      restaurantId,
      items: cart.items.map((item) => ({
        foodId: item.foodId._id,
        quantity: item.quantity,
      })),
      totalAmount,
    });


    cart.items = [];
    await cart.save();

    res.status(201).json({ message: "Order placed successfully", newOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId })
      .populate("items.foodId")
      .populate("restaurantId", "name location");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getRestaurantOrders = async (req, res) => {
  try {
    const restaurantId = req.user.id;
    const orders = await Order.find({ restaurantId })
      .populate("items.foodId")
      .populate("userId", "name email");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
