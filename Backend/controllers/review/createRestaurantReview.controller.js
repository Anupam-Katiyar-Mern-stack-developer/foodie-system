import { createRestaurantReviewService } from "../../services/review.service.js";

export const createRestaurantReview = async (req, res, next) => {
  try {
    const userId = req.auth.userId;

    const { orderId, rating, review } = req.body;

    const result = await createRestaurantReviewService({
      userId,
      orderId,
      rating,
      review,
    });

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
