import { z } from 'zod';
import { Product } from '../models/Product';
import { HttpError, run } from '../middleware/errors';
const fields = z.object({ name: z.string().trim().min(2).max(100), description: z.string().trim().min(3).max(500), category: z.string().trim().min(2).max(50), price: z.number().positive().max(100000).refine(n => Math.abs(n * 100 - Math.round(n * 100)) < 0.000001, 'Usa máximo dos decimales'), active: z.boolean().default(true) });
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const query = z.object({ q: z.string().trim().max(100).optional(), category: z.string().trim().max(50).optional() });
function listing(admin: boolean) {
  return run(async (req, res) => {
    const { q, category } = query.parse(req.query);
    const filter: Record<string, unknown> = admin ? {} : { active: true };
    if (q) filter.$or = ['name', 'description'].map(k => ({ [k]: { $regex: escape(q), $options: 'i' } }));
    if (category) filter.category = category;
    res.json(await Product.find(filter).sort({ name: 1 }));
  });
}
export const catalog = listing(false);
export const adminList = listing(true);
export const create = run(async (req, res) => res.status(201).json(await Product.create(fields.parse(req.body))));
export const update = run(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, fields.parse(req.body), { new: true, runValidators: true });
  if (!product) throw new HttpError(404, 'Producto no encontrado');
  res.json(product);
});
export const remove = run(async (req, res) => {
  if (!await Product.findByIdAndDelete(req.params.id)) throw new HttpError(404, 'Producto no encontrado');
  res.status(204).end();
});
