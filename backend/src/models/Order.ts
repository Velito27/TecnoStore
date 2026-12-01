import { Schema, model } from 'mongoose';
export const statuses = ['Pendiente', 'Confirmado', 'Entregado', 'Cancelado'] as const;
const item = new Schema({
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 }
}, { _id: false });
const schema = new Schema({
  customer: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  items: { type: [item], required: true },
  total: { type: Number, required: true },
  status: { type: String, enum: statuses, default: 'Pendiente' }
}, { timestamps: true });
export const Order = model('Order', schema);
