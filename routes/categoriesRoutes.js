const express = require("express");
//const categoriescontroller =require("../controllers/categoriescontroller.js");
const categoriescontroller=require("../controllers/categoriescontroller.js")
const router = express.Router();
const {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
} = require("../controllers/categoriescontroller");



router.get("/", getAllCategories);
router.get("/:id", getCategoryById);
router.post("/", createCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

module.exports = router;