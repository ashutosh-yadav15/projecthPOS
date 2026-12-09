import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 120 }, code: { type: String, required: true, trim: true },
  address: { type: String, default: '' }, phone: { type: String, default: '' }, gstin: { type: String, default: '' },
  currency: { type: String, default: 'INR' }, timezone: { type: String, default: 'Asia/Kolkata' }, isActive: { type: Boolean, default: true }
}, { timestamps: true });
schema.index({ tenantId: 1, code: 1 }, { unique: true });
export default mongoose.model('Outlet', schema);