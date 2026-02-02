import express, { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import terrenoRoutes from './routes/terrenoRoutes';
import { errorHandler } from './middlewares/errorHandler';

dotenv.config();

const app: Application = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'SMART CHANCAY API - Sistema de compra/venta de terrenos ZEEP',
    version: '1.0.0',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/terrenos', terrenoRoutes);

app.use(errorHandler);

export default app;
