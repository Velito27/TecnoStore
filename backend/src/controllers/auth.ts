import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';
import { z } from 'zod';
import { config } from '../config/env';
import { User } from '../models/User';
import { Session } from '../models/Session';
import { run, HttpError } from '../middleware/errors';
const credentials = z.object({ email: z.string().trim().email().max(120).toLowerCase(), password: z.string().min(8).max(72).refine(p => Buffer.byteLength(p) <= 72, 'Contraseña demasiado larga') });
const registration = credentials.extend({ name: z.string().trim().min(2).max(80) });
export const register = run(async (req, res) => {
  const input = registration.parse(req.body);
  const user = await User.create({ ...input, password: await bcrypt.hash(input.password, 12), role: 'cliente' });
  res.status(201).json({ id: user.id, message: 'Cuenta registrada' });
});
export const login = run(async (req, res) => {
  const input = credentials.parse(req.body);
  const user = await User.findOne({ email: input.email }).select('+password');
  if (!user || !await bcrypt.compare(input.password, user.password)) throw new HttpError(401, 'Correo o contraseña incorrectos');
  const sid = randomUUID();
  const token = jwt.sign({}, config.secret, { algorithm: 'HS256', subject: user.id, jwtid: sid, expiresIn: '8h' });
  await Session.create({ sid, user: user._id, expiresAt: new Date(Date.now() + 8 * 3600000) });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});
export const me = run(async (req, res) => {
  const user = await User.findById(req.auth!.id).select('name email role');
  res.json(user);
});
export const logout = run(async (req, res) => {
  await Session.deleteOne({ sid: req.auth!.sid });
  res.json({ message: 'Sesión cerrada' });
});
