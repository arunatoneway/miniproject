const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name: String,
  price: Number,
  categoryId:{ type: mongoose.Schema.Types.ObjectId, ref: "Foodcategory_fd" },
  rating: Number,
  image: String,
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant_fd" },
});

module.exports = mongoose.model("Food_fd", foodSchema);
