const pool = require("../config/database");

const getAllProducts = async () => {
    const result = await pool.query(
        "SELECT * FROM products ORDER BY product_id"
    );

    return result.rows;
};

const getProductById = async (id) => {
    const result = await pool.query(
        "SELECT * FROM products WHERE product_id = $1",
        [id]
    );

    return result.rows[0];
};

const createProduct = async (name, description, price, category_id) => {
    const result = await pool.query(
        `INSERT INTO products
        (name, description, price, category_id)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [name, description, price, category_id]
    );

    return result.rows[0];
};

const updateProduct = async (id, name, description, price, category_id) => {
    const result = await pool.query(
        `UPDATE products
        SET name = $1,
            description = $2,
            price = $3,
            category_id = $4
        WHERE product_id = $5
        RETURNING *`,
        [name, description, price, category_id, id]
    );

    return result.rows[0];
};

const deleteProduct = async (id) => {
    const result = await pool.query(
        "DELETE FROM products WHERE product_id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};