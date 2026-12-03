import { Router } from 'express';
import { uploadImage } from '../controllers/uploadController.js';
import { requireOwnerAuth } from '../middleware/ownerAuth.js';
import { imageUpload } from '../middleware/upload.js';

const router = Router();
router.post('/image', requireOwnerAuth, imageUpload.single('image'), uploadImage);
export default router;
