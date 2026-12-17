import pool from "../config/database.js";

export const createRestaurantReviewService = async ({
  userId,
  orderId,
  rating,
  review,
}) => {
  // 1. Validate rating
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }

  // 2. Check whether order belongs to user and is delivered
  const orderResult = await pool.query(
    `
    SELECT o.id
    FROM orders o
    JOIN order_groups og
      ON og.id = o.order_group_id
    WHERE o.id = $1
      AND og.user_id = $2
      AND o.status = 'DELIVERED'
    `,
    [orderId, userId],
  );

  if (orderResult.rows.length === 0) {
    throw new Error("Delivered order not found");
  }

  // 3. Create review
  const result = await pool.query(
    `
    INSERT INTO restaurant_reviews
      (user_id, order_id, rating, review)
    VALUES ($1, $2, $3, $4)
    RETURNING *
    `,
    [userId, orderId, rating, review || null],
  );

  return result.rows[0];
};

export const getRestaurantReviewsService = async ({
  restaurantId,
  limit = 10,
  offset = 0,
}) => {
  const result = await pool.query(
    `
    SELECT
      rr.id,
      rr.rating,
      rr.review,
      rr.created_at,
      rr.user_id
    FROM restaurant_reviews rr
    JOIN orders o
      ON o.id = rr.order_id
    WHERE o.restaurant_id = $1
    ORDER BY rr.created_at DESC
    LIMIT $2 OFFSET $3
    `,
    [restaurantId, limit, offset],
  );

  return result.rows;
};

export const getRestaurantRatingSummaryService = async (restaurantId) => {
  const result = await pool.query(
    `
    SELECT
      COALESCE(ROUND(AVG(rr.rating), 1), 0) AS average_rating,
      COUNT(rr.id) AS total_reviews
    FROM restaurant_reviews rr
    JOIN orders o
      ON o.id = rr.order_id
    WHERE o.restaurant_id = $1
    `,
    [restaurantId],
  );

  return result.rows[0];
};
