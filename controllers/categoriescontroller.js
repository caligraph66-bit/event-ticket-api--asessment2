const categoriesService = require("../services/categoriesService");

const getAllCategories = async (req, res) => {
    try {
        const categories = await categoriesService.getAllCategories();

        res.status(200).json(categories);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to get categories",
            error: error.message
        });
    }
};

const getCategoryById = async (req, res) => {
    try {
        const category = await categoriesService.getCategoryById(
            req.params.id
        );

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json(category);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to get category",
            error: error.message
        });
    }
};

const createCategory = async (req, res) => {
    try {
        const body = req.body || {};

        const name = body.name;

        if (!name) {
            return res.status(400).json({
                message: "Category name is required"
            });
        }

        const category = await categoriesService.createCategory(name);

        res.status(201).json(category);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to create category",
            error: error.message
        });
    }
};

const updateCategory = async (req, res) => {
    try {
        const body = req.body || {};

        const category = await categoriesService.updateCategory(
            req.params.id,
            body.name
        );

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json(category);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update category",
            error: error.message
        });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const category = await categoriesService.deleteCategory(
            req.params.id
        );

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.status(200).json({
            message: "Category deleted successfully",
            category
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to delete category",
            error: error.message
        });
    }
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};