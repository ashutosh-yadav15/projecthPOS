import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  passwordHash: { type: String, select: false }, googleId: { type: String, sparse: true, unique: true }, avatarUrl: { type: String, default: '' },
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  outletIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Outlet' }],
  role: { type: String, enum: ['OWNER', 'MANAGER', 'CASHIER', 'KITCHEN', 'WAITER'], default: 'OWNER' },
  isActive: { type: Boolean, default: true }, lastLoginAt: Date
}, { timestamps: true });
export default mongoose.model('User', schema);