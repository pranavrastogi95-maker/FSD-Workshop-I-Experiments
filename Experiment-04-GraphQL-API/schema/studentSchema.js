import { buildSchema } from "graphql";
import { students } from "../data/students.js";

export const studentSchema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`);

export const rootResolver = {
  students: () => students,
  student: ({ id }) => students.find((entry) => entry.id === id) || null
};
