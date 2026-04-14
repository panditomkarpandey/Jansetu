import dotenv from 'dotenv';

dotenv.config();

const isDev = process.env.NODE_ENV !== 'production';

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5000'),
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:5173',
  
  // Core requirements (always needed)
  DATABASE_URL: process.env.DATABASE_URL || '',
  
  // Optional in dev, required in prod
  UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL || '',
  UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN || '',
  
  FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID || '',
  FIREBASE_CLIENT_EMAIL: process.env.FIREBASE_CLIENT_EMAIL || '',
  FIREBASE_PRIVATE_KEY: process.env.FIREBASE_PRIVATE_KEY || '',
  
  GROQ_API_KEY: process.env.GROQ_API_KEY || '',
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
  
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
  
  RESEND_API_KEY: process.env.RESEND_API_KEY || '',
  
  // Optional
  SENTRY_DSN: process.env.SENTRY_DSN || '',
};

export const validateEnv = () => {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Always required
  if (!env.DATABASE_URL) {
    errors.push('DATABASE_URL');
  }

  // Required in production, warn in development
  const prodRequired = [
    'UPSTASH_REDIS_REST_URL',
    'UPSTASH_REDIS_REST_TOKEN',
    'FIREBASE_PROJECT_ID',
    'FIREBASE_CLIENT_EMAIL',
    'FIREBASE_PRIVATE_KEY',
    'GROQ_API_KEY',
    'GEMINI_API_KEY',
    'CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
    'RESEND_API_KEY',
  ];

  prodRequired.forEach(key => {
    const value = env[key as keyof typeof env];
    if (!value) {
      if (isDev) {
        warnings.push(key);
      } else {
        errors.push(key);
      }
    }
  });

  if (errors.length > 0) {
    console.error(`❌ CRITICAL Missing required env vars: ${errors.join(', ')}`);
    if (!isDev) {
      process.exit(1);
    }
  }

  if (warnings.length > 0) {
    console.warn(`⚠️  Missing optional env vars (dev mode): ${warnings.join(', ')}`);
  }

  console.log(`✅ Environment validated [${env.NODE_ENV}]`);
};
