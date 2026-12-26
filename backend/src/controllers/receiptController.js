import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
const dir = process.env.UPLOAD_DIR || 'uploads';
fs.mkdirSync(dir, { recursive: true });
const storage = multer.diskStorage({
  destination: dir,
  filename: (req, file, cb) =>
    cb(
      null,
      `${req.user.id}-${Date.now()}${path.extname(file.originalname).toLowerCase()}`
    ),
});
export const upload = multer({
  storage,
  limits: { fileSize: Number(process.env.MAX_UPLOAD_MB || 5) * 1024 * 1024 },
  fileFilter: (req, file, cb) =>
    cb(
      null,
      ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(
        file.mimetype
      )
    ),
}).single('receipt');
export async function scanReceipt(req, res) {
  if (!req.file)
    return res
      .status(400)
      .json({ message: 'Upload a JPG, PNG, WEBP or PDF receipt (max 5 MB)' });
  res.status(202).json({
    message:
      'Receipt uploaded. OCR provider integration is ready to be configured.',
    fileName: req.file.filename,
    extracted: { merchant: null, date: null, total: null, category: null },
    requiresConfirmation: true,
  });
}
