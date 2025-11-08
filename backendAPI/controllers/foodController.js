const Food = require("../models/foodModel");
const FoodCategory = require("../models/foodcategoryModel");

exports.addFood = async (req, res) => {
  try {
    const { name, price, categoryId, rating, image, restaurantId } = req.body;
    const food = await Food.create({ name, price, categoryId, rating, image, restaurantId });
    res.status(201).json({ message: "Food item added", food });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllFoods = async (req, res) => {
  try {
    const foods = await Food.find().populate("categoryId").populate("restaurantId");
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id).populate("categoryId").populate("restaurantId");
    if (!food) return res.status(404).json({ message: "Food not found" });
    res.json(food);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.searchFoods = async (req, res) => {
  try {
    const query = req.query.q?.toLowerCase() || "";
    const foods = await Food.find({ name: { $regex: query, $options: "i" } }).populate("categoryId");
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteFood = async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);
    res.json({ message: "Food deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
