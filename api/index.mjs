import app from '../server/src/app.js';
import { connectDatabase } from '../server/src/config/db.js';

export default async function handler(req, res) {
  try {
    await connectDatabase();
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
  }
  return app(req, res);
}
