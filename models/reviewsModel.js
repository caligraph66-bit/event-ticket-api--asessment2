const pool = require("../config/database");

const getAllReviews = async () => {
    const result = await pool.query(
        "SELECT * FROM reviews ORDER BY review_id"
    );

    return result.rows;
};

const getReviewById = async (id) => {
    const result = await pool.query(
        "SELECT * FROM reviews WHERE review_id = $1",
        [id]
    );

    return result.rows[0];
};

const createReview = async (product_id, rating, comment) => {
    const result = await pool.query(
        `INSERT INTO reviews
        (product_id, rating, comment)
        VALUES ($1, $2, $3)
        RETURNING *`,
        [product_id, rating, comment]
    );

    return result.rows[0];
};

const updateReview = async (id, product_id, rating, comment) => {
    const result = await pool.query(
        `UPDATE reviews
        SET product_id = $1,
            rating = $2,
            comment = $3
        WHERE review_id = $4
        RETURNING *`,
        [product_id, rating, comment, id]
    );

    return result.rows[0];
};

const deleteReview = async (id) => {
    const result = await pool.query(
        "DELETE FROM reviews WHERE review_id = $1 RETURNING *",
        [id]
    );

    return result.rows[0];
};

module.exports = {
    getAllReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};