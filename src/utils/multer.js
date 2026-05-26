import fs from 'fs';
import path from 'path';
import multer from 'multer';

const coversDir = path.join(process.cwd(), 'uploads', 'covers');
const audioDir = path.join(process.cwd(), 'uploads', 'audio');
const playlistCoversDir = path.join(process.cwd(), 'uploads', 'playlists');
const avatarsDir = path.join(process.cwd(), 'uploads', 'avatars');

if (!fs.existsSync(coversDir)) {
  fs.mkdirSync(coversDir, { recursive: true });
}

if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}

if (!fs.existsSync(playlistCoversDir)) {
  fs.mkdirSync(playlistCoversDir, { recursive: true });
}

if (!fs.existsSync(avatarsDir)) {
  fs.mkdirSync(avatarsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'cover') {
      return cb(null, coversDir);
    }

    if (file.fieldname === 'audio') {
      return cb(null, audioDir);
    }

    if (file.fieldname === 'playlistCover') {
      return cb(null, playlistCoversDir);
    }

    if (file.fieldname === 'avatar') {
      return cb(null, avatarsDir);
    }

    return cb(new Error('Invalid upload field'));
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/\s+/g, '-');
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const imageFilter = (req, file, cb) => {
  if (file.fieldname === 'cover') {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Only JPG, PNG, or WEBP images are allowed'));
    }

    return cb(null, true);
  }

  if (file.fieldname === 'audio') {
    const allowed = [
      'audio/mpeg',
      'audio/mp3',
      'audio/wav',
      'audio/x-wav',
      'audio/flac',
      'audio/x-flac',
    ];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Only MP3, WAV, or FLAC audio is allowed'));
    }

    return cb(null, true);
  }

  if (file.fieldname === 'playlistCover' || file.fieldname === 'avatar') {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Only JPG, PNG, or WEBP images are allowed'));
    }

    return cb(null, true);
  }

  return cb(new Error('Invalid upload field'));
};

export const uploadAvatar = multer({
  storage,
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export const uploadTrackAssets = multer({
  storage,
  fileFilter: imageFilter,
  limits: { fileSize: 50 * 1024 * 1024 },
});

export const uploadPlaylistCover = multer({
  storage,
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});
