import dotenv from 'dotenv';
import connectToDatabase from './config/db.js';
import { buildApp } from './app.js';

dotenv.config();

const app = buildApp();

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

const start = async () => {
  try {
    await connectToDatabase(MONGODB_URI);
    app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

start();


