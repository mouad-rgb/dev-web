const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    const types = /jpeg|jpg|png|gif/;
    const okExt = types.test(path.extname(file.originalname).toLowerCase());
    const okMime = types.test(file.mimetype);
    if (okExt && okMime) return cb(null, true);
    cb(new Error('Seuls les fichiers images sont autorisés !'));
  },
});

module.exports = upload;