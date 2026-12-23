import { foodResolvers } from "./food.resolver.js";

export const resolvers = {
  Query: {
    ...foodResolvers.Query,
  },
};
