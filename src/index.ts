import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import mongoose from 'mongoose';
import router from './routes/index.js';
import { errorHandler } from './middleware/error.js';

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI!;

if (!process.env.NEBIUS_API_KEY) {
  console.error('Error: NEBIUS_API_KEY is not set in .env');
  process.exit(1);
}

app.use(express.json());

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error', err));

app.get('/health', (_, res) => {
  res.json({
    status: 'ok',
    port: process.env.PORT,
    mongoUri: process.env.MONGO_URI,
  });
});

app.use(router);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
