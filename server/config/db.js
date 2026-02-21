import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase() {
  mongoose.set('strictQuery', true);
  await mongoose.connect(env.mongodbUri, {
    dbName: process.env.MONGODB_DB_NAME || 'career_advisor'
  });
}
