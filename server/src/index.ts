import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import connectMongoDB from "./db/mongoDb/connection.js";
import connectPostgres from "./db/postgres/connection.js";
import graphqlServer from "./graphql/index.js";
import { expressMiddleware } from "@as-integrations/express5";

const PORT = process.env.PORT || 5000;

Promise.all([
  connectMongoDB(),
  connectPostgres(),
  graphqlServer.start(),
])
  .then(() => {
    console.log("Databases and Apollo GraphQL server initialized successfully");

    // Mount Apollo Server GraphQL middleware on /graphql
    app.use("/graphql", expressMiddleware(graphqlServer));

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`GraphQL endpoint ready at http://localhost:${PORT}/graphql`);
    });
  })
  .catch((error) => {
    console.error("Initialization failed:", error);
    process.exit(1);
  });
