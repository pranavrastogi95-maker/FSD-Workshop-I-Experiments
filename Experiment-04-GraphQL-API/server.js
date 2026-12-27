import express from "express";
import { graphqlHTTP } from "express-graphql";
import { studentSchema, rootResolver } from "./schema/studentSchema.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.get("/", (req, res) => {
  res.json({
    service: "Student GraphQL API",
    endpoint: "/graphql"
  });
});

app.use(
  "/graphql",
  graphqlHTTP({
    schema: studentSchema,
    rootValue: rootResolver,
    graphiql: true
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL endpoint active at http://localhost:${PORT}/graphql`);
});
