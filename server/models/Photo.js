import mongoose from 'mongoose';

const photoSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  fileSizeMB: { type: Number, required: true },
  eventCategory: { 
    type: String, 
    enum: ['marriage', 'birthday', 'anniversary', 'festival', 'other'],
    required: true 
  },
  storagePath: { type: String, required: true },
  uploadedDate: { type: Date, default: Date.now }
});

export default mongoose.model('Photo', photoSchema);

