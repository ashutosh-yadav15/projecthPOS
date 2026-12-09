import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  outletId: { type: mongoose.Schema.Types.ObjectId, ref: 'Outlet', required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 }, category: { type: String, required: true, trim: true, maxlength: 60 },
  description: { type: String, default: '', maxlength: 500 }, pricePaise: { type: Number, required: true, min: 0 },
  taxRate: { type: Number, default: 5, min: 0, max: 100 }, sku: { type: String, default: '' }, station: { type: String, default: 'Main kitchen' },
  isAvailable: { type: Boolean, default: true }, createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
schema.index({ tenantId: 1, outletId: 1, name: 1 });
export default mongoose.model('MenuItem', schema);