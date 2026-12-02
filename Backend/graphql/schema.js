import { gql } from "graphql-tag";
export const typeDefs = gql`
  type Food {
    id: ID!
    name: String!
    slug: String!
    price: Float!
    discountPrice: Float
    image: String
    isVeg: Boolean!
  }

  type Category {
    id: ID!
    name: String!
    slug: String!
    image: String!
  }

  type Query {
    foods: [Food!]!
    categories: [Category!]!
    searchFoods(
      search: String!
      limit: Int = 10
      offset: Int = 0
      isVeg: Boolean
      minPrice: Float
      maxPrice: Float
    ): [Food!]!
  }
`;
