import { getRestaurantsService } from "../../services/restaurant.service.js";

export const restaurantResolvers = {
  Query: {
    restaurants: async (_, { page, limit }) => {
      const result = await getRestaurantsService({
        page,
        limit,
      });

      return result;
    },
  },
};
