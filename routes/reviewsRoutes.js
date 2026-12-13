const express = require("express");

const reviewsController = require("../controllers/reviewscontroller");

const router = express.Router();

router.get("/", reviewsController.getAllReviews);
router.get("/:id", reviewsController.getReviewById);
router.post("/", reviewsController.createReview);
router.put("/:id", reviewsController.updateReview);
router.delete("/:id", reviewsController.deleteReview);

module.exports = router;