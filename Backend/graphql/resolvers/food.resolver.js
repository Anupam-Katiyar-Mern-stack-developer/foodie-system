import { getFoodsService } from "../../services/food.service.js";

export const foodResolvers = {
  Query: {
    foods: async (_, { page, limit }) => {
      const result = await getFoodsService({
        page,
        limit,
      });

      return {
        ...result,

        foods: result.foods.map((food) => ({
          ...food,

          price: Number(food.price),

          discountPrice:
            food.discountPrice == null ? null : Number(food.discountPrice),
        })),
      };
    },
  },
};
