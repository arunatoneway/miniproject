const mongoose = require("mongoose");

const foodcategorySchema = new mongoose.Schema({
  name: String,
  image: String,
});

module.exports = mongoose.model("Foodcategory_fd", foodcategorySchema);