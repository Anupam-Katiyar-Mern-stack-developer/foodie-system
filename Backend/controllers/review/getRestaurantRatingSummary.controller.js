import { getRestaurantRatingSummaryService } from "../../services/review.service.js";

export const getRestaurantRatingSummary = async (req, res, next) => {
  try {
    const { restaurantSlug } = req.params;

    const reviews = await getRestaurantReviewsService({
      restaurantSlug,
      limit,
      offset,
    });

    return res.status(200).json({
      success: true,
      message: "Restaurant rating summary fetched successfully",
      data: summary,
    });
  } catch (error) {
    next(error);
  }
};
