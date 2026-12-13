const reviewsService = require("../services/reviewsService");

const getAllReviews = async (req, res) => {
    try {
        const reviews = await reviewsService.getAllReviews();
        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get reviews",
            error: error.message
        });
    }
};

const getReviewById = async (req, res) => {
    try {
        const review = await reviewsService.getReviewById(req.params.id);

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({
            message: "Failed to get review",
            error: error.message
        });
    }
};

const createReview = async (req, res) => {
    try {
        const body = req.body || {};

        if (!body.product_id || body.rating === undefined) {
            return res.status(400).json({
                message: "product_id and rating are required"
            });
        }

        const review = await reviewsService.createReview(
            body.product_id,
            body.rating,
            body.comment
        );

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({
            message: "Failed to create review",
            error: error.message
        });
    }
};

const updateReview = async (req, res) => {
    try {
        const body = req.body || {};

        const review = await reviewsService.updateReview(
            req.params.id,
            body.product_id,
            body.rating,
            body.comment
        );

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({
            message: "Failed to update review",
            error: error.message
        });
    }
};

const deleteReview = async (req, res) => {
    try {
        const review = await reviewsService.deleteReview(req.params.id);

        if (!review) {
            return res.status(404).json({
                message: "Review not found"
            });
        }

        res.status(200).json({
            message: "Review deleted successfully",
            review
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete review",
            error: error.message
        });
    }
};

module.exports = {
    getAllReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};