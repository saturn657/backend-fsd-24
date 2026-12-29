const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();
const students = [
  { id: "1", name: "Aarav", course: "CSE" },
  { id: "2", name: "Diya", course: "IT" }
];

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    course: String!
  }

  type Query {
    hello: String!
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, course: String!): Student!
  }
`);

const root = {
  hello: () => "Welcome to GraphQL API",
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id) || null,
  addStudent: ({ name, course }) => {
    const student = {
      id: String(Date.now()),
      name: name.trim(),
      course: course.trim()
    };
    students.push(student);
    return student;
  }
};

app.use("/graphql", graphqlHTTP({
  schema,
  rootValue: root,
  graphiql: true
}));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`GraphQL API running at http://localhost:${PORT}/graphql`);
});
