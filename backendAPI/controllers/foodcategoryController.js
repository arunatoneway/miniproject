const FoodCategory = require("../models/foodcategoryModel");

exports.addCategory = async (req, res) => {
  try {
    const { name, image } = req.body;
    const category = await FoodCategory.create({ name, image });
    res.status(201).json({ message: "Category added", category });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await FoodCategory.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
