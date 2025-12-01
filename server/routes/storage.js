import express from 'express';
import User from '../models/User.js';
import StoragePurchase from '../models/StoragePurchase.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get storage info
router.get('/profile', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('totalStorageGB usedStorageMB');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({
      total_storage_gb: user.totalStorageGB,
      used_storage_mb: user.usedStorageMB
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Purchase storage
router.post('/purchase', authenticate, async (req, res) => {
  try {
    const { storageGB } = req.body;

    if (!storageGB || storageGB < 1) {
      return res.status(400).json({ error: 'Invalid storage amount' });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const pricePerGB = 100;
    const totalAmount = storageGB * pricePerGB;
    const mockPaymentId = `PAY_${Date.now()}`;

    // Record purchase
    const purchase = new StoragePurchase({
      userId: req.userId,
      storageAmountGB: storageGB,
      amountPaid: totalAmount,
      paymentId: mockPaymentId,
      paymentStatus: 'success'
    });
    await purchase.save();

    // Update user storage
    user.totalStorageGB = (user.totalStorageGB || 0) + storageGB;
    await user.save();

    res.json({
      message: 'Storage purchased successfully',
      totalStorageGB: user.totalStorageGB
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

