import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { db } from "./db";

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client: db.client, // The MongoClient instance
  }),

  emailAndPassword: {
    enabled: true,
  },
});