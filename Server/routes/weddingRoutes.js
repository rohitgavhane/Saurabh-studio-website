const express = require('express');
const multer = require('multer');
const path = require('path');

const fs = require('fs');
const {
    getAllGalleries,
    getGalleryByFolderName,
    uploadAssetToGallery
} = require('../controllers/weddingController');

const router = express.Router();
// Ensure uploads directory exists
const uploadDir = 'uploads/temp';
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure Multer for temporary disk storage to handle large files
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        // Give the file a unique name but keep its original extension
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage, // ✅ Use the storage configuration
    limits: {
        fileSize: 30 * 1024 * 1024, // ✅ 30MB per file
        files: 20, // allow up to 20 files
    },
    fileFilter: (req, file, cb) => {
        // Optional: Add file type validation
        const allowedTypes = /jpeg|jpg|png|gif|webp|mp4|mov|avi|mkv/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);
        
        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only images and videos are allowed.'));
        }
    }
});

// Route to get all wedding galleries (folders)
router.route('/').get(getAllGalleries);

// Route to get all assets from a specific gallery
router.route('/:folderName').get(getGalleryByFolderName);

// Route to upload an asset to a specific gallery
router.route('/:folderName/upload').post(upload.single('file'), uploadAssetToGallery);

module.exports = router;