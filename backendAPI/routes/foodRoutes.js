const express = require("express");
const { addFood, getAllFoods, getFoodById, searchFoods, deleteFood } = require("../controllers/foodController");
const router = express.Router();

router.post("/", addFood);
router.get("/", getAllFoods);
router.get("/search", searchFoods);
router.get("/:id", getFoodById);
router.delete("/:id", deleteFood);

module.exports = router;
