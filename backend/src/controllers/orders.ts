import { z } from 'zod';
import { Product } from '../models/Product';
import { Order, statuses } from '../models/Order';
import { run, HttpError } from '../middleware/errors';
const orderInput = z.object({ items: z.array(z.object({ product: z.string().regex(/^[a-f0-9]{24}$/i), quantity: z.number().int().min(1).max(50) })).min(1).max(30) });
export const create = run(async (req, res) => {
  const { items } = orderInput.parse(req.body);
  const ids = new Set(items.map(i => i.product.toLowerCase()));
  if (ids.size !== items.length) throw new HttpError(400, 'No repitas productos en el pedido');
  const products = await Product.find({ _id: { $in: [...ids] }, active: true });
  if (products.length !== items.length) throw new HttpError(400, 'Hay productos que ya no están disponibles');
  const detail = items.map(i => {
    const product = products.find(p => p.id === i.product.toLowerCase())!;
    return { product: product._id, name: product.name, price: product.price, quantity: i.quantity };
  });
  const total = detail.reduce((sum, i) => sum + Math.round(i.price * 100) * i.quantity, 0) / 100;
  res.status(201).json(await Order.create({ customer: req.auth!.id, items: detail, total, status: 'Pendiente' }));
});
export const list = run(async (req, res) => {
  const filter = req.auth!.role === 'admin' ? {} : { customer: req.auth!.id };
  res.json(await Order.find(filter).populate('customer', 'name email').sort({ createdAt: -1 }));
});
export const detail = run(async (req, res) => {
  const filter = req.auth!.role === 'admin' ? {} : { customer: req.auth!.id };
  const order = await Order.findOne({ _id: req.params.id, ...filter }).populate('customer', 'name email');
  if (!order) throw new HttpError(404, 'Pedido no encontrado');
  res.json(order);
});
const transitions: Record<string, string[]> = { Pendiente: ['Confirmado', 'Cancelado'], Confirmado: ['Entregado', 'Cancelado'], Entregado: [], Cancelado: [] };
export const status = run(async (req, res) => {
  const { status } = z.object({ status: z.enum(statuses) }).parse(req.body);
  const order = await Order.findById(req.params.id);
  if (!order) throw new HttpError(404, 'Pedido no encontrado');
  if (order.status === status) return res.json(order);
  if (!transitions[order.status || '']?.includes(status)) throw new HttpError(400, 'No se puede cambiar a ese estado');
  const changed = await Order.findOneAndUpdate({ _id: order._id, status: order.status }, { status }, { new: true, runValidators: true });
  if (!changed) throw new HttpError(409, 'El pedido cambió, actualiza la lista');
  res.json(changed);
});
