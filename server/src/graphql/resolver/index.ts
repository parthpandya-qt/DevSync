import { userResolvers } from "./user.js";

export const resolvers = {

  Query: {
    _empty: () => "DevSync GraphQL API is running",
  },
  Mutation: {
    ...userResolvers.Mutation,
  },
};
