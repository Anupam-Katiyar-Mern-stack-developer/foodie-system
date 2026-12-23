import { gql } from "graphql-tag";
export const foodTypeDefs = gql`
  type Food {
    name: String!
    slug: String!
    description: String
    price: Float!
    discountPrice: Float
    image: String
    preparationTime: Int
    isVeg: Boolean!
    isAvailable: Boolean!
    categoryName: String
    categorySlug: String
    restaurantName: String
    restaurantSlug: String
  }

  type Pagination {
    page: Int!
    limit: Int!
    total: Int!
    totalPages: Int!
  }

  type FoodListResponse {
    foods: [Food!]!
    pagination: Pagination!
  }

  extend type Query {
    foods(page: Int = 1, limit: Int = 20): FoodListResponse!
  }
`;
