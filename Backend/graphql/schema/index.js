import { gql } from "graphql-tag";
import { foodTypeDefs } from "./food.schema";
import { categoryTypeDefs } from "./category.schema";

const baseSchema = gql`
  type Query {
    _empty: String
  }
`;

export const typeDefs = [baseSchema, foodTypeDefs, categoryTypeDefs];
