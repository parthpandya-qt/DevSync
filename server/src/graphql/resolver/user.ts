import { GraphQLError } from "graphql";
import bcrypt from "bcryptjs";
import { db } from "../../prisma/db.js";

interface RegisterUserArgs {
  name?: string;
  email: string;
  username?: string;
  password: string;
}

export const userResolvers = {
    Mutation: {
    registerUser: async (
        _parent: unknown,
        args: RegisterUserArgs
    ) => {
        const { name, email, username, password } = args;

      
        const normalizedEmail = email.trim().toLowerCase();

        if (password.length < 8) {
        throw new GraphQLError(
            "Password must contain at least 8 characters",
            { extensions: { code: "BAD_USER_INPUT" } }
        );
        }

        const existingEmail = await db.orm.public.User
            .where({ email: normalizedEmail })
            .first();

        if (existingEmail) {
            throw new GraphQLError("Email already registered", {
            extensions: { code: "BAD_USER_INPUT" },
        });
      }

     
        if (username) {
        const existingUsername = await db.orm.public.User
          .where({ username })
          .first();

        if (existingUsername) {
            throw new GraphQLError("Username already taken", {
            extensions: { code: "BAD_USER_INPUT" },
            });
        }
        }

     
        const hashedPassword = await bcrypt.hash(password, 12);


        const user = await db.orm.public.User.create({
            name: name ?? null,
            email: normalizedEmail,
            username: username ?? null,
            password: hashedPassword,
        });

   
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            username: user.username,
            createdAt: user.createdAt.toISOString(),
        };
        },
    },
};