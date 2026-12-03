import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { configureCloudinary, cloudinary } from '../config/cloudinary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const uploadsDir = path.resolve(__dirname, '../../uploads');

const MIME_TO_EXT = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

export async function uploadImage(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Choose an image to upload.' });
    }

    if (configureCloudinary()) {
      const uploaded = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'rk-designs/projects', resource_type: 'image' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          },
        );
        stream.end(req.file.buffer);
      });
      return res.status(201).json({
        success: true,
        data: {
          url: uploaded.secure_url,
          publicId: uploaded.public_id,
          width: uploaded.width,
          height: uploaded.height,
          storage: 'cloudinary',
        },
      });
    }

    await fs.mkdir(uploadsDir, { recursive: true });
    const ext = MIME_TO_EXT[req.file.mimetype] || '.jpg';
    const filename = `${crypto.randomUUID()}${ext}`;
    await fs.writeFile(path.join(uploadsDir, filename), req.file.buffer);

    return res.status(201).json({
      success: true,
      data: {
        url: `/uploads/${filename}`,
        filename,
        storage: 'local',
      },
    });
  } catch (error) {
    return next(error);
  }
}
