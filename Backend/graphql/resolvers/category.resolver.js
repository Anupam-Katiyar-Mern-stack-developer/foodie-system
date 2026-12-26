import { getCategoriesService } from "../../services/category.service.js";

export const categoryResolvers = {
  Query: {
    categories: async () => {
      const result = await getCategoriesService();
      return result;
    },
  },
};
