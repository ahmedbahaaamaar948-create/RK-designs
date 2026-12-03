import { Router } from 'express';
import {
  createOwnerProject,
  deleteOwnerEnquiry,
  deleteOwnerProject,
  getOwnerSession,
  listOwnerEnquiries,
  listOwnerProjects,
  loginOwner,
  logoutOwner,
  updateEnquiryStatus,
  updateOwnerProject,
  updateProfile,
} from '../controllers/ownerController.js';
import { uploadImage } from '../controllers/uploadController.js';
import { requireOwnerAuth } from '../middleware/ownerAuth.js';
import { imageUpload } from '../middleware/upload.js';

const router = Router();

router.get('/session', getOwnerSession);
router.post('/login', loginOwner);
router.post('/logout', logoutOwner);

router.use(requireOwnerAuth);
router.put('/profile', updateProfile);
router.post('/upload', imageUpload.single('image'), uploadImage);
router.get('/projects', listOwnerProjects);
router.post('/projects', createOwnerProject);
router.put('/projects/:id', updateOwnerProject);
router.delete('/projects/:id', deleteOwnerProject);
router.get('/enquiries', listOwnerEnquiries);
router.patch('/enquiries/:id', updateEnquiryStatus);
router.delete('/enquiries/:id', deleteOwnerEnquiry);

export default router;
