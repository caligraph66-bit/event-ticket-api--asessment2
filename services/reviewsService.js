const reviewsModel = require("../models/reviewsModel");

const getAllReviews = async () => {
    return await reviewsModel.getAllReviews();
};

const getReviewById = async (id) => {
    return await reviewsModel.getReviewById(id);
};

const createReview = async (product_id, rating, comment) => {
    return await reviewsModel.createReview(
        product_id,
        rating,
        comment
    );
};

const updateReview = async (id, product_id, rating, comment) => {
    return await reviewsModel.updateReview(
        id,
        product_id,
        rating,
        comment
    );
};

const deleteReview = async (id) => {
    return await reviewsModel.deleteReview(id);
};

module.exports = {
    getAllReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};