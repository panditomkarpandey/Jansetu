import './config/env';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import hpp from 'hpp';
import * as Sentry from '@sentry/node';
import { env, validateEnv } from './config/env';
import { logger } from './utils/logger';

// Routes
import authRoutes from './routes/auth.routes';
import complaintRoutes from './routes/complaint.routes';
import schemeRoutes from './routes/scheme.routes';
import mlaRoutes from './routes/mla.routes';
import rtiRoutes from './routes/rti.routes';
import userRoutes from './routes/user.routes';
import chatRoutes from './routes/chat.routes';

validateEnv();

const app = express();

// Sentry
if (env.SENTRY_DSN) {
  Sentry.init({ dsn: env.SENTRY_DSN, environment: env.NODE_ENV });
}

// Security
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: false,
}));

app.use(cors({
  origin: [env.FRONTEND_URL, 'http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(hpp());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Trust proxy for Render.com
app.set('trust proxy', 1);

// Health check — used by frontend keep-alive
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), env: env.NODE_ENV });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api/mla', mlaRoutes);
app.use('/api/rti', rtiRoutes);
app.use('/api/user', userRoutes);
app.use('/api', chatRoutes);

// 404
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

// Global error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  logger.error('Unhandled error', err);
  if (env.SENTRY_DSN) Sentry.captureException(err);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

app.listen(env.PORT, () => {
  logger.info(`🚀 JanSetu backend running on port ${env.PORT} [${env.NODE_ENV}]`);
});

export default app;
