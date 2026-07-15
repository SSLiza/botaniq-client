import dns from "node:dns";
dns.setServers(["1.1.1.1", "1.0.0.1"]);

import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

async function connectToDatabase(): Promise<Db | null> {
  if (!uri) {
    throw new Error("MONGODB_URI is not set");
  }

  if (!cachedClient) {
    cachedClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 3000,
      retryReads: false,
      retryWrites: false,
    });
  }

  if (!cachedDb) {
    await cachedClient.connect();
    cachedDb = cachedClient.db("botaniq");
  }

  return cachedDb;
}

export async function getDb(): Promise<Db | null> {
  try {
    return await connectToDatabase();
  } catch (error) {
    console.warn("⚠️ MongoDB unavailable. Continuing without database access.", error);
    return null;
  }
}

export async function getDbClient(): Promise<MongoClient | null> {
  try {
    if (!cachedClient) {
      cachedClient = new MongoClient(uri!, {
        serverSelectionTimeoutMS: 3000,
        retryReads: false,
        retryWrites: false,
      });
    }

    if (!cachedDb) {
      await cachedClient.connect();
      cachedDb = cachedClient.db("botaniq");
    }

    return cachedClient;
  } catch (error) {
    console.warn("⚠️ MongoDB unavailable. Continuing without database access.", error);
    return null;
  }
}