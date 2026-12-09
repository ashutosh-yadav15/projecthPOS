import mongoose from 'mongoose';
const itemSchema = new mongoose.Schema({
  menuItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem', required: true }, name: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 }, unitPricePaise: { type: Number, required: true, min: 0 },
  taxRate: { type: Number, required: true, min: 0, max: 100 }, lineTotalPaise: { type: Number, required: true, min: 0 },
  station: { type: String, default: 'Main kitchen' }, notes: { type: String, default: '' }
}, { _id: false });
const paymentSchema = new mongoose.Schema({
  method: { type: String, enum: ['CASH', 'UPI', 'CARD', 'ONLINE', 'OTHER'], required: true },
  amountPaise: { type: Number, required: true, min: 1 }, reference: { type: String, default: '' },
  recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, paidAt: { type: Date, default: Date.now }
}, { _id: false });
const schema = new mongoose.Schema({
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  outletId: { type: mongoose.Schema.Types.ObjectId, ref: 'Outlet', required: true, index: true },
  orderNumber: { type: String, required: true }, kotNumber: { type: String, required: true },
  orderType: { type: String, enum: ['DINE_IN', 'TAKEAWAY', 'PICKUP', 'DELIVERY'], default: 'TAKEAWAY' }, tableLabel: { type: String, default: '' },
  items: { type: [itemSchema], validate: value => value.length > 0 }, subtotalPaise: { type: Number, required: true }, taxPaise: { type: Number, required: true },
  discountPaise: { type: Number, default: 0 }, totalPaise: { type: Number, required: true }, amountPaidPaise: { type: Number, default: 0 },
  paymentStatus: { type: String, enum: ['UNPAID', 'PARTIAL', 'PAID', 'REFUNDED'], default: 'UNPAID' }, payments: { type: [paymentSchema], default: [] },
  status: { type: String, enum: ['NEW', 'ACCEPTED', 'PREPARING', 'READY', 'SERVED', 'CANCELLED'], default: 'NEW' },
  notes: { type: String, default: '' }, createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
schema.index({ tenantId: 1, outletId: 1, orderNumber: 1 }, { unique: true });
schema.index({ tenantId: 1, outletId: 1, createdAt: -1 });
export default mongoose.model('Order', schema);