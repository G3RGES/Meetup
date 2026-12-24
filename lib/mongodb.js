import { MongoClient } from "mongodb";

// Connection string comes from the environment (MONGODB_URI) — never hardcode it.
// Returns null when unset so builds without the env var still succeed.
export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  return MongoClient.connect(uri);
}
