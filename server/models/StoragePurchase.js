import mongoose from 'mongoose';

const storagePurchaseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  storageAmountGB: { type: Number, required: true },
  amountPaid: { type: Number, required: true },
  paymentId: { type: String, required: true },
  paymentStatus: { type: String, default: 'success' },
  purchaseDate: { type: Date, default: Date.now }
});

export default mongoose.model('StoragePurchase', storagePurchaseSchema);

