const multer = require('multer');
const storage = multer.memoryStorage({
    destination: (req, file, cb) => cb(null, '/'),
});
const upload = multer({
    storage,
    limits: { fileSize: 1024 * 1024 * 5 }, // 5MB
}).single('image');

module.exports = upload;