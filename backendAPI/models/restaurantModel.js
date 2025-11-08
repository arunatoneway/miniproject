const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  location: String,
});

module.exports = mongoose.model("Restaurant_fd", restaurantSchema);
