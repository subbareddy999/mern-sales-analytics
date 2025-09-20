import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  orderDate: { type: Date, required: true },
  totalPrice: { type: Number, required: true },
});

export default mongoose.model('Order', OrderSchema);
