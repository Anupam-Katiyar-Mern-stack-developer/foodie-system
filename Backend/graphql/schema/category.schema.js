import { gql } from "graphql-tag";

export const categoryTypeDefs = gql`
  type Category {
    name: String!
    slug: String!
    image: String!
    description: String
    isActive: Boolean
  }

  extend type Query {
    categories: [Category!]!
  }
`;
