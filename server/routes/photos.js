import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs-extra';
import mongoose from 'mongoose';
import Photo from '../models/Photo.js';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Ensure upload directory exists
const uploadDir = process.env.UPLOAD_DIR || './uploads';
fs.ensureDirSync(uploadDir);

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const userDir = path.join(uploadDir, req.userId);
    fs.ensureDirSync(userDir);
    cb(null, userDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}_${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// Upload photos
router.post('/upload', authenticate, upload.array('photos'), async (req, res) => {
  try {
    const { eventCategory } = req.body;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    if (!eventCategory) {
      return res.status(400).json({ error: 'Event category is required' });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const totalStorageMB = user.totalStorageGB * 1024;
    const usedStorageMB = user.usedStorageMB || 0;
    const remainingStorageMB = totalStorageMB - usedStorageMB;

    // Calculate total file size
    let totalFileSizeMB = 0;
    files.forEach(file => {
      totalFileSizeMB += file.size / (1024 * 1024);
    });

    if (totalFileSizeMB > remainingStorageMB) {
      return res.status(400).json({ error: 'Not enough storage space' });
    }

    // Save photo records
    const photos = files.map(file => ({
      userId: req.userId,
      fileName: file.originalname,
      fileSizeMB: file.size / (1024 * 1024),
      eventCategory,
      storagePath: path.join(req.userId, file.filename)
    }));

    await Photo.insertMany(photos);

    // Update user storage
    user.usedStorageMB = usedStorageMB + totalFileSizeMB;
    await user.save();

    res.json({ message: 'Photos uploaded successfully', count: photos.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all photos
router.get('/', authenticate, async (req, res) => {
  try {
    const photos = await Photo.find({ userId: req.userId })
      .sort({ uploadedDate: -1 });
    res.json(photos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get photo file
router.get('/:photoId/file', authenticate, async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.photoId);
    
    if (!photo || photo.userId.toString() !== req.userId) {
      return res.status(404).json({ error: 'Photo not found' });
    }

    const filePath = path.join(uploadDir, photo.storagePath);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found' });
    }

    // Set appropriate content type for images
    const ext = path.extname(photo.fileName).toLowerCase();
    const contentTypes = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.webp': 'image/webp',
      '.bmp': 'image/bmp',
    };
    
    const contentType = contentTypes[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'private, max-age=3600');
    
    res.sendFile(path.resolve(filePath));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete multiple photos (must come before single delete route)
router.delete('/', authenticate, async (req, res) => {
  try {
    const { photoIds } = req.body;
    
    if (!photoIds || !Array.isArray(photoIds) || photoIds.length === 0) {
      return res.status(400).json({ error: 'Photo IDs are required' });
    }

    // Validate MongoDB ObjectIds
    const validIds = photoIds.filter(id => mongoose.Types.ObjectId.isValid(id));
    
    if (validIds.length === 0) {
      return res.status(400).json({ error: 'Invalid photo IDs provided' });
    }

    // Find all photos belonging to the user
    const photos = await Photo.find({
      _id: { $in: validIds },
      userId: req.userId
    });

    if (photos.length === 0) {
      return res.status(404).json({ error: 'No photos found' });
    }

    let totalSizeMB = 0;

    // Delete files from filesystem
    for (const photo of photos) {
      const filePath = path.join(uploadDir, photo.storagePath);
      if (fs.existsSync(filePath)) {
        fs.removeSync(filePath);
      }
      totalSizeMB += photo.fileSizeMB;
    }

    // Update user storage
    const user = await User.findById(req.userId);
    if (user) {
      user.usedStorageMB = Math.max(0, (user.usedStorageMB || 0) - totalSizeMB);
      await user.save();
    }

    // Delete photo records
    await Photo.deleteMany({
      _id: { $in: validIds },
      userId: req.userId
    });

    res.json({ message: `${photos.length} photo(s) deleted successfully`, count: photos.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete single photo
router.delete('/:photoId', authenticate, async (req, res) => {
  try {
    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.photoId)) {
      return res.status(400).json({ error: 'Invalid photo ID' });
    }

    const photo = await Photo.findById(req.params.photoId);
    
    if (!photo || photo.userId.toString() !== req.userId) {
      return res.status(404).json({ error: 'Photo not found' });
    }

    // Delete file from filesystem
    const filePath = path.join(uploadDir, photo.storagePath);
    if (fs.existsSync(filePath)) {
      fs.removeSync(filePath);
    }

    // Update user storage
    const user = await User.findById(req.userId);
    if (user) {
      user.usedStorageMB = Math.max(0, (user.usedStorageMB || 0) - photo.fileSizeMB);
      await user.save();
    }

    // Delete photo record
    await Photo.findByIdAndDelete(req.params.photoId);

    res.json({ message: 'Photo deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

