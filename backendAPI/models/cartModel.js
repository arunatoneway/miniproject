const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User_fd" },
  items: [
    {
      foodId: { type: mongoose.Schema.Types.ObjectId, ref: "Food_fd" },
      quantity: { type: Number, default: 1 },
    },
  ],
});

module.exports = mongoose.model("Cart_fd", cartSchema);
