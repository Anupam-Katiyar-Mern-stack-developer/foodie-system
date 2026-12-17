import express from "express";

import { authMiddleware } from "../middleware/auth.middleware.js";

import { createRestaurantReview } from "../controllers/review/createRestaurantReview.controller.js";

import { getRestaurantReviews } from "../controllers/review/getRestaurantReviews.controller.js";

import { getRestaurantRatingSummary } from "../controllers/review/getRestaurantRatingSummary.controller.js";

const router = express.Router();

// User: submit review
router.post("/user/reviews", authMiddleware, createRestaurantReview);

// Public: restaurant reviews
router.get("/restaurants/:restaurantSlug/reviews", getRestaurantReviews);

// Public: restaurant rating summary
router.get("/restaurants/:restaurantSlug/rating", getRestaurantRatingSummary);

export default router;
