import { gql } from "graphql-tag";
export const typeDefs = gql`
  type Food {
    id: ID!
    name: String!
    price: Float!
    image: String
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
    searchFoods(search: String!): [Food!]!
  }
`;
