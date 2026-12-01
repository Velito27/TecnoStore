import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env';
import { Session } from '../models/Session';
import { User } from '../models/User';
import { HttpError, run } from './errors';

declare global {
  namespace Express { interface Request { auth?: { id: string; role: string; sid: string }; } }
}
export const authenticate = run(async (req, res, next) => {
  const token = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
  if (!token) throw new HttpError(401, 'Inicia sesión primero');
  let data: jwt.JwtPayload;
  try { data = jwt.verify(token, config.secret, { algorithms: ['HS256'] }) as jwt.JwtPayload; }
  catch { throw new HttpError(401, 'La sesión no es válida'); }
  if (typeof data.sub !== 'string' || typeof data.jti !== 'string') throw new HttpError(401, 'Sesión inválida');
  const session = await Session.findOne({ sid: data.jti, user: data.sub, expiresAt: { $gt: new Date() } });
  const user = session && await User.findById(data.sub);
  if (!user) throw new HttpError(401, 'La sesión terminó');
  req.auth = { id: user.id, role: user.role || 'cliente', sid: data.jti };
  next();
});
export function role(expected: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.auth?.role !== expected) return next(new HttpError(403, 'No tienes permiso'));
    next();
  };
}
