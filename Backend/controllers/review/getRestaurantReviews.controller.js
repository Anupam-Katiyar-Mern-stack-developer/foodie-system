import { getRestaurantReviewsService } from "../../services/review.service.js";

export const getRestaurantReviews = async (req, res, next) => {
  try {
    const { restaurantId } = req.params;

    const page = Math.max(Number.parseInt(req.query.page) || 1, 1);

    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit) || 10, 1),
      50,
    );

    const offset = (page - 1) * limit;

    const reviews = await getRestaurantReviewsService({
      restaurantId,
      limit,
      offset,
    });

    return res.status(200).json({
      success: true,
      message: "Restaurant reviews fetched successfully",
      data: reviews,
      pagination: {
        page,
        limit,
      },
    });
  } catch (error) {
    next(error);
  }
};
