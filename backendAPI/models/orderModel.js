const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User_fd" },
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant_fd" },
  items: [
    {
      foodId: { type: mongoose.Schema.Types.ObjectId, ref: "Food_fd" },
      quantity: Number,
    },
  ],
  totalAmount: Number,
  status: { type: String, default: "Pending" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Order_fd", orderSchema);
