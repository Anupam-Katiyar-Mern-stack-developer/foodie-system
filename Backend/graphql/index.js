import {ApolloServer} from "@apollo/server";
import {expressMiddleware} from "@as-integrations/express5";

import {typeDefs} from "./schema.js";
import { resolvers } from "./resolver.js";


export const startGraphQLServer =async(app)=>{
    const server =new ApolloServer({
        typeDefs,resolvers
    });
    await server.start();

    app.use("/api/graphql",expressMiddleware(server));
    console.log("graphQL server initialized")
}