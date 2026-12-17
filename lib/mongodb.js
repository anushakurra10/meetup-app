import { MongoClient } from 'mongodb';

const globalForMongo = globalThis;

export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI is not configured.');
  }

  if (!globalForMongo.mongoClientPromise) {
    const client = new MongoClient(uri);
    globalForMongo.mongoClientPromise = client.connect();
  }

  const client = await globalForMongo.mongoClientPromise;
  const databaseName = process.env.MONGODB_DB || 'meetups';

  return client.db(databaseName);
}
