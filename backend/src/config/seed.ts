import bcrypt from 'bcryptjs';
import { config } from './env';
import { User } from '../models/User';
import { Product } from '../models/Product';
export async function seed() {
  if (config.adminEmail && config.adminPassword) {
    if (config.adminPassword.length < 12 || Buffer.byteLength(config.adminPassword) > 72) throw new Error('ADMIN_PASSWORD debe tener entre 12 y 72 bytes');
    const current = await User.findOne({ email: config.adminEmail });
    if (current && current.role !== 'admin') throw new Error('El correo del administrador ya está ocupado');
    if (!current) await User.create({ name: 'Administrador', email: config.adminEmail, password: await bcrypt.hash(config.adminPassword, 12), role: 'admin' });
  }
  if (process.env.SEED_PRODUCTS === 'true' && await Product.countDocuments() === 0) {
    await Product.insertMany([
      { name: 'Mouse Logitech G203', description: 'Mouse con cable y sensor óptico.', category: 'Periféricos', price: 89.90 },
      { name: 'Teclado Redragon Kumara', description: 'Teclado mecánico compacto.', category: 'Periféricos', price: 149.90 },
      { name: 'SSD Kingston 500 GB', description: 'Unidad de almacenamiento NVMe.', category: 'Almacenamiento', price: 179.00 },
      { name: 'Audífonos HyperX Cloud Stinger', description: 'Audífonos con micrófono para PC.', category: 'Audio', price: 129.90 },
      { name: 'Memoria USB 64 GB', description: 'Memoria portátil USB 3.0.', category: 'Almacenamiento', price: 29.90 },
      { name: 'Monitor 24 pulgadas', description: 'Pantalla Full HD para escritorio.', category: 'Monitores', price: 499.00 }
    ]);
  }
}
