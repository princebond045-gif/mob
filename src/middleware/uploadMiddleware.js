const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const ApiError = require('../utils/ApiError');

const uploadDir = path.join(__dirname, '..', '..', 'uploads');

const ensureUploadDir = () => {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  return uploadDir;
};

ensureUploadDir();

const allowedExtensions = ['.png', '.jpg', '.jpeg', '.webp', '.gif'];

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    try {
      cb(null, ensureUploadDir());
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const safeExt = allowedExtensions.includes(ext) ? ext : '.jpg';
    cb(null, `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${safeExt}`);
  }
});

const imageFileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith('image/')) {
    return cb(null, true);
  }
  return cb(new ApiError(400, 'Only image files are allowed'));
};

const upload = multer({
  storage,
  fileFilter: imageFileFilter,
  limits: {
    fileSize: 8 * 1024 * 1024,
    files: 5
  }
});

const base64ImagePattern = /^data:image\/(png|jpe?g|webp|gif);base64,/i;

const saveBase64Image = (dataUrl) => {
  if (typeof dataUrl !== 'string') return null;

  const trimmed = dataUrl.trim();
  const match = /^data:image\/(png|jpe?g|webp|gif);base64,(.+)$/i.exec(trimmed);
  if (!base64ImagePattern.test(trimmed) || !match) return null;

  const buffer = Buffer.from(match[2], 'base64');
  if (!buffer.length) return null;

  const ext = match[1].toLowerCase() === 'jpeg' ? '.jpg' : `.${match[1].toLowerCase()}`;
  const filename = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${ext}`;
  fs.writeFileSync(path.join(ensureUploadDir(), filename), buffer);

  return `/uploads/${filename}`;
};

module.exports = {
  upload,
  uploadDir,
  ensureUploadDir,
  saveBase64Image
};
