import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: Number(process.env.PORT || 4000),
  mongo: process.env.MONGO_URI || '',
  secret: process.env.JWT_SECRET || '',
  origins: (process.env.CORS_ORIGINS || 'http://localhost:4200,http://localhost:3000').split(',').map(s => s.trim()).filter(Boolean),
  adminEmail: process.env.ADMIN_EMAIL?.trim().toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD,
};
if (!config.mongo || config.secret.length < 32) {
  throw new Error('Configura MONGO_URI y JWT_SECRET (mínimo 32 caracteres).');
}
