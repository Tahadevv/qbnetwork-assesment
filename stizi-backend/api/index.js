import dotenv from 'dotenv';
import connectToDatabase from '../src/config/db.js';
import { buildApp } from '../src/app.js';

dotenv.config();

let cachedApp;
let cachedDbPromise;

const ensureDb = () => {
  if (!cachedDbPromise) {
    cachedDbPromise = connectToDatabase(process.env.MONGODB_URI);
  }
  return cachedDbPromise;
};

export default async function handler(req, res) {
  await ensureDb();
  if (!cachedApp) {
    cachedApp = buildApp();
  }
  return cachedApp(req, res);
}


