const pool = require("../config/database");

const getAllCategories = async () => {
    const result = await pool.query(
        "SELECT * FROM categories ORDER BY category_id"
    );

    return result.rows;
};

const getCategoryById = async (id) => {
    const result = await pool.query(
        "SELECT * FROM categories WHERE category_id = $1",
        [id]
    );

    return result.rows[0];
};

const createCategory = async (name) => {
    const result = await pool.query(
        "INSERT INTO categories (name) VALUES ($1) RETURNING *",
        [name]
    );

    return result.rows[0];
};

const updateCategory = async (id, name) => {
    const result = await pool.query(
        "UPDATE categories SET name = $1 WHERE category_id = $2 RETURNING *",
        [name, id]
    );

    return result.rows[0];
};

const deleteCategory = async (id) => {
    const result = await pool.query(
        "DELETE FROM categories WHERE category_id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};