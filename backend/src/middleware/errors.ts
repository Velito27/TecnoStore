import { Request, Response, NextFunction, RequestHandler } from 'express';
import { ZodError } from 'zod';
export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
export const run = (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>): RequestHandler =>
  (req, res, next) => { Promise.resolve(fn(req, res, next)).catch(next); };
export function errors(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof ZodError) return res.status(400).json({ message: err.issues[0]?.message || 'Datos incorrectos' });
  if (err instanceof HttpError) return res.status(err.status).json({ message: err.message });
  if (err.code === 11000) return res.status(409).json({ message: 'El registro ya existe' });
  if (err.name === 'ValidationError' || err.name === 'CastError' || err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Datos incorrectos' });
  console.error(err.message);
  return res.status(500).json({ message: 'Error del servidor' });
}
