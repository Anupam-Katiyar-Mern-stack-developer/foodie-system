import pool from "../config/database.js";

export const resolvers = {
  Query: {
    foods: async () => {
      const result = await pool.query(`
        SELECT
          f.id::text AS id,
          f.name,
          f.price::float8 AS price,
          f.image
        FROM foods f
        INNER JOIN restaurants r
          ON f.restaurant_id = r.id
        WHERE
          f.is_available = true
          AND r.approval_status = 'APPROVED'
          AND r.is_blocked = false
        ORDER BY f.created_at DESC
      `);

      return result.rows;
    },

    categories: async () => {
      const result = await pool.query(
        `
       SELECT id, name, slug, image
FROM categories
WHERE is_active = true
ORDER BY display_order ASC
        `,
      );

      return result.rows;
    },

    searchFoods: async (
      _,
      { search, limit = 10, offset = 0, isVeg, minPrice, maxPrice },
    ) => {
      const term = `%${search.trim()}%`;

      const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50);
      const safeOffset = Math.max(Number(offset) || 0, 0);

      const result = await pool.query(
        `
      SELECT
  f.id::text AS id,
  f.name,
  f.slug,
  f.price::float8 AS price,
  f.discount_price::float8 AS "discountPrice",
  f.image,
  f.is_veg AS "isVeg"
      FROM foods f
      INNER JOIN restaurants r
        ON f.restaurant_id = r.id
      left join categories c
      on f.category_id =c.id

      WHERE
        f.is_available = true
        AND r.approval_status = 'APPROVED'
        AND r.is_blocked = false
        AND ($4::boolean IS NULL OR f.is_veg =$4)
        AND ($5::numeric IS NULL OR f.price >= $5)
        AND ($6::numeric IS NULL OR f.price <= $6)
        AND (
          f.name ILIKE $1
          OR f.description ILIKE $1
          or c.name ilike $1
          or r.restaurant_name ilike $1
        )
      ORDER BY f.created_at DESC
      LIMIT $2::int OFFSET $3::int
    `,
        [
          term,
          safeLimit,
          safeOffset,
          isVeg ?? null,
          minPrice ?? null,
          maxPrice ?? null,
        ],
      );

      return result.rows;
    },
  },
};
