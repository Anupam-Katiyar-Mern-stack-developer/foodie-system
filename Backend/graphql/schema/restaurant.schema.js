import { gql } from "graphql-tag";
export const restaurantTypeDefs = gql`
  type Restaurant {
    restauarantName: String!
    slug: String!
    description: String
    logo: String
    banner: String
    addressLine: String
    city: String
    state: String
    pincode: String
    isOpen: Boolean!
  }
  type RestaurantListResponse {
    restaurants: [Restaurant!]!
    pagination: Pagination!
  }

  extend type Query {
    restaurant(page: Int = 1, limit: Int = 20): RestaurantListResponse!
  }
`;
