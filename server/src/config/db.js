import mongoose from 'mongoose';

let connectionPromise = null;

export async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is not set. Starting API without database-backed features.');
    return false;
  }
  if (mongoose.connection.readyState === 1) {
    return true;
  }
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 4500,
      connectTimeoutMS: 4500,
    }).catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }
  await connectionPromise;
  console.log('MongoDB connected');
  return true;
}
