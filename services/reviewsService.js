const db = require("../db.json");

const getAllReviews = async () => {
    return db.reviews;
};

const getReviewById = async (id) => {
    return db.reviews.find(r => r.id == id);
};

const createReview = async (product_id, rating, comment) => {
    const review = {
        id: db.reviews.length + 1,
        product_id: product_id,
        rating: rating,
        comment: comment
    };
    db.reviews.push(review);
    return review;
};

const updateReview = async (id, product_id, rating, comment) => {
    const review = db.reviews.find(r => r.id == id);
    if (review) {
        review.product_id = product_id;
        review.rating = rating;
        review.comment = comment;
    }
    return review;
};

const deleteReview = async (id) => {
    const index = db.reviews.findIndex(r => r.id == id);
    if (index === -1) {
        return null;
    }
    return db.reviews.splice(index, 1)[0];
};

module.exports = {
    getAllReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};