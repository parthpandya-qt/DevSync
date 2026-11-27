export const userTypeDefs = `

    type User {
        id: Int!
        name: String
        email: String!
        username: String
        createdAt: String!
    }

    type Mutation {
        registerUser(
        name: String
        email: String!
        username: String
        password: String!
    ): User!
  }

`;