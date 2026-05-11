import express from 'express';
import mongoose from 'mongoose';
import router from './routes/index.js';
import { errorHandler } from './middleware/error.js';

const app = express();
const PORT = 3000;

app.use(express.json());

mongoose
  .connect('mongodb://127.0.0.1:27017/articles')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error', err));

app.get('/health', (_, res) => {
  res.json({ status: 'ok' });
});

app.use(router);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
