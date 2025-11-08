const express = require("express");
const { addCategory, getAllCategories } = require("../controllers/foodcategoryController");
const router = express.Router();

router.post("/", addCategory);
router.get("/", getAllCategories);

module.exports = router;
