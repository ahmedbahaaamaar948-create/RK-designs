import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/db.js';

const port = Number(process.env.PORT) || 5000;

try {
  await connectDatabase();
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  console.warn('API will start, but database-backed features will not be available until MongoDB connects.');
}

app.listen(port, () => console.log(`RK Designs API listening on http://localhost:${port}`));