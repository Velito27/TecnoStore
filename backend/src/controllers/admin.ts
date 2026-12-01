import { User } from '../models/User';
import { Product } from '../models/Product';
import { Order } from '../models/Order';
import { run } from '../middleware/errors';
export const dashboard = run(async (req, res) => {
  const [users, products, orders, pending] = await Promise.all([User.countDocuments(), Product.countDocuments(), Order.countDocuments(), Order.countDocuments({ status: 'Pendiente' })]);
  res.json({ users, products, orders, pending });
});
export const users = run(async (req, res) => res.json(await User.find().select('name email role createdAt').sort({ createdAt: -1 })));
