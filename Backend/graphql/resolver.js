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

    searchFoods: async (_, { search }) => {
      const term = `%${search.trim()}%`;

      const result = await pool.query(
        `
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
        AND (
          f.name ILIKE $1
          OR f.description ILIKE $1
        )
      ORDER BY f.created_at DESC
      LIMIT 10
    `,
        [term],
      );

      return result.rows;
    },
  },
};
