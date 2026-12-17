const db = require("../db.json");

const getAllCategories = async () => {
    return db.categories;
};

const getCategoryById = async (id) => {
    return db.categories.find(c => c.id == id);
};

const createCategory = async (name) => {
    const category = {
        id: db.categories.length + 1,
        name: name
    };
    db.categories.push(category);
    return category;
};

const updateCategory = async (id, name) => {
    const category = db.categories.find(c => c.id == id);
    if (category) {
        category.name = name;
    }
    return category;
};

const deleteCategory = async (id) => {
    const index = db.categories.findIndex(c => c.id == id);
    if (index === -1) {
        return null;
    }
    return db.categories.splice(index, 1)[0];
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};