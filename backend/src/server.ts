import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { config } from './config/env';
import { seed } from './config/seed';
import { api } from './routes';
import { errors, HttpError } from './middleware/errors';
import { User } from './models/User';
import { Session } from './models/Session';
const app = express();
if (process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: (origin, cb) => !origin || config.origins.includes(origin) ? cb(null, true) : cb(new HttpError(403, 'Origen no permitido')) }));
app.use(express.json({ limit: '100kb' }));
app.get('/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({ ok: connected, database: connected ? 'connected' : 'disconnected' });
});
app.use('/api', api);
app.use((req, res) => res.status(404).json({ message: 'Ruta no encontrada' }));
app.use(errors);
async function start() {
  await mongoose.connect(config.mongo);
  await Promise.all([User.init(), Session.init()]);
  await seed();
  app.listen(config.port, '0.0.0.0', () => console.log(`API en puerto ${config.port}`));
}
start().catch(err => { console.error(err.message); process.exit(1); });
