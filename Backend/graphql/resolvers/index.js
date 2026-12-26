import { foodResolvers } from "./food.resolver.js";
import { categoryResolvers } from "./category.resolver.js";
import { restaurantResolvers } from "./restaurant.resolver.js";
export const resolvers = {
  Query: {
    ...foodResolvers.Query,
    ...categoryResolvers.Query,
    ...restaurantResolvers.Query,
  },
};