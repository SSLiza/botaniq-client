import dns from "node:dns";
dns.setServers(["1.1.1.1", "1.0.0.1"]);

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;

export const client = new MongoClient(uri);

await client.connect();

export const db = client.db("botaniq");