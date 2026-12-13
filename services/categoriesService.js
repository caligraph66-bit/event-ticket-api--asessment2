const categoriesModel = require("../models/categoriesModel");

const getAllCategories = async () => {
    return await categoriesModel.getAllCategories();
};

const getCategoryById = async (id) => {
    return await categoriesModel.getCategoryById(id);
};

const createCategory = async (name) => {
    return await categoriesModel.createCategory(name);
};

const updateCategory = async (id, name) => {
    return await categoriesModel.updateCategory(id, name);
};

const deleteCategory = async (id) => {
    return await categoriesModel.deleteCategory(id);
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};