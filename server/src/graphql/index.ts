import { ApolloServer } from "@apollo/server";
import { typeDefs } from "./typeDefs/index.js";

import { resolvers } from "./resolver/index.js";

const graphqlServer = new ApolloServer({
  typeDefs,
  resolvers,
});

export default graphqlServer;
