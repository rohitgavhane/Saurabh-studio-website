const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    timeout: 300000,
});

// Helper function to safely delete files
const safeDeleteFile = async (filePath, retries = 3, delay = 1000) => {
    for (let i = 0; i < retries; i++) {
        try {
            if (fs.existsSync(filePath)) {
                await fs.promises.unlink(filePath);
                console.log(`✅ File deleted: ${path.basename(filePath)}`);
                return true;
            }
            return true; // File doesn't exist, consider it deleted
        } catch (error) {
            console.log(`⚠️ Delete attempt ${i + 1}/${retries} failed for ${path.basename(filePath)}: ${error.message}`);
            if (i < retries - 1) {
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }
    console.error(`❌ Failed to delete ${path.basename(filePath)} after ${retries} attempts`);
    return false;
};

// Helper function to compress image
const compressImage = async (inputPath, outputPath, targetSizeKB = 8000) => {
    try {
        const metadata = await sharp(inputPath).metadata();
        console.log(`Original image: ${metadata.width}x${metadata.height}, ${(metadata.size / 1024).toFixed(2)} KB`);

        let quality = 85;
        let width = metadata.width;
        let height = metadata.height;

        // If image is too large, resize it first
        if (metadata.width > 3000 || metadata.height > 3000) {
            const aspectRatio = metadata.width / metadata.height;
            if (aspectRatio > 1) {
                width = 3000;
                height = Math.round(3000 / aspectRatio);
            } else {
                height = 3000;
                width = Math.round(3000 * aspectRatio);
            }
        }

        // Try different compression levels
        while (quality > 10) {
            const sharpInstance = sharp(inputPath)
                .resize(width, height, { 
                    fit: 'inside',
                    withoutEnlargement: true 
                })
                .jpeg({ quality, progressive: true });

            await sharpInstance.toFile(outputPath);

            const stats = fs.statSync(outputPath);
            const fileSizeKB = stats.size / 1024;
            
            console.log(`Compressed with quality ${quality}: ${fileSizeKB.toFixed(2)} KB`);

            if (fileSizeKB <= targetSizeKB) {
                console.log(`✅ Compression successful: ${fileSizeKB.toFixed(2)} KB (${(stats.size / (1024 * 1024)).toFixed(2)} MB)`);
                return stats.size;
            }

            quality -= 10;
            
            // If still too large, reduce dimensions further
            if (quality <= 20 && fileSizeKB > targetSizeKB) {
                width = Math.round(width * 0.9);
                height = Math.round(height * 0.9);
                quality = 85;
            }
        }

        // If we still can't compress enough, return the last attempt
        const stats = fs.statSync(outputPath);
        return stats.size;

    } catch (error) {
        console.error('Image compression error:', error);
        throw error;
    }
};

// @desc    Get all wedding galleries (by listing folders)
// @route   GET /api/gallery
exports.getAllGalleries = async (req, res, next) => {
    try {
        const { folders } = await cloudinary.api.sub_folders('SaurabhStudio');
        res.json({ success: true, data: folders });
    } catch (err) {
        next(err);
    }
};

// @desc    Get all assets from a specific gallery (folder)
// @route   GET /api/gallery/:folderName
// In weddingController.js

// @desc    Get all assets from a specific gallery (folder)
// @route   GET /api/gallery/:folderName
exports.getGalleryByFolderName = async (req, res, next) => {
    try {
        const folderName = req.params.folderName;
        // Correct the folder path to include the 'Home' parent folder
        const fullFolderPath = `SaurabhStudio/${folderName}`;
        console.log("Searching Cloudinary for folder:", fullFolderPath); // This log will now show the correct path

        const { resources } = await cloudinary.search
            .expression(`folder:${fullFolderPath}`)
            .sort_by('public_id', 'desc')
            .max_results(50)
            .execute();

        res.json({ success: true, data: resources });
    } catch (err) {
        console.error('Cloudinary search error:', err);
        next(err);
    }
};

// @desc    Upload an asset to a specific gallery (folder) - with compression for large files
// @route   POST /api/gallery/:folderName/upload
exports.uploadAssetToGallery = async (req, res, next) => {
    const tempPath = req.file?.path;
    if (!tempPath) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    let compressedPath = null;
    const filesToCleanup = [];

    try {
        const isVideo = req.file.mimetype.startsWith('video');
        const isImage = req.file.mimetype.startsWith('image');
        const resource_type = isVideo ? 'video' : 'image';
        const folder = `SaurabhStudio/${req.params.folderName}`;
        const fileSize = req.file.size;

        console.log(`Processing file: ${req.file.originalname}, Size: ${(fileSize / (1024 * 1024)).toFixed(2)} MB, Type: ${resource_type}`);

        // Add original file to cleanup list
        filesToCleanup.push(tempPath);

        // ✅ Reject if file exceeds 30MB
        if (fileSize > 30 * 1024 * 1024) {
            await safeDeleteFile(tempPath);
            return res.status(413).json({
                success: false,
                message: 'File size exceeds the maximum limit of 30MB.',
            });
        }

        let uploadPath = tempPath;
        let finalFileSize = fileSize;
        let wasCompressed = false;

        // ✅ For images larger than 8MB, compress them
        if (isImage && fileSize > 8 * 1024 * 1024) {
            console.log(`Compressing image to fit Cloudinary's 10MB limit...`);
            
            compressedPath = path.join(path.dirname(tempPath), 'compressed-' + path.basename(tempPath, path.extname(tempPath)) + '.jpg');
            filesToCleanup.push(compressedPath);
            
            try {
                finalFileSize = await compressImage(tempPath, compressedPath, 8000); // Target 8MB
                uploadPath = compressedPath;
                wasCompressed = true;
                console.log(`Image compressed from ${(fileSize / (1024 * 1024)).toFixed(2)}MB to ${(finalFileSize / (1024 * 1024)).toFixed(2)}MB`);
            } catch (compressionError) {
                console.error('Compression failed:', compressionError);
                // If compression fails, try with original file (might still work if under 10MB)
                if (fileSize > 10 * 1024 * 1024) {
                    throw new Error('File too large and compression failed');
                }
            }
        }

        // ✅ Check final file size before upload
        if (finalFileSize > 10 * 1024 * 1024) {
            throw new Error(`File still too large after compression: ${(finalFileSize / (1024 * 1024)).toFixed(2)}MB`);
        }

        let result;

        if (isVideo || finalFileSize > 5 * 1024 * 1024) {
            // Use stream upload for videos and larger files
            console.log(`Using stream upload...`);
            
            result = await new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream({
                    resource_type,
                    folder,
                    timeout: 300000,
                    quality: "auto",
                    fetch_format: "auto",
                }, (error, result) => {
                    if (error) {
                        console.error('Stream upload error:', error);
                        reject(error);
                    } else {
                        console.log('Stream upload successful:', result.public_id);
                        resolve(result);
                    }
                });

                const readStream = fs.createReadStream(uploadPath);
                readStream.pipe(stream);

                // Handle stream errors
                readStream.on('error', (error) => {
                    console.error('Read stream error:', error);
                    reject(error);
                });
            });

        } else {
            // Regular upload for smaller files
            console.log(`Using regular upload...`);
            
            result = await cloudinary.uploader.upload(uploadPath, {
                resource_type,
                folder,
                timeout: 300000,
                quality: "auto",
                fetch_format: "auto",
            });
        }

        // Success response
        const response = {
            success: true,
            data: {
                public_id: result.public_id,
                secure_url: result.secure_url,
                url: result.url,
                format: result.format,
                resource_type: result.resource_type,
                width: result.width,
                height: result.height,
                bytes: result.bytes,
                created_at: result.created_at
            },
            originalFileSize: `${(fileSize / (1024 * 1024)).toFixed(2)} MB`,
            finalFileSize: `${(finalFileSize / (1024 * 1024)).toFixed(2)} MB`,
            wasCompressed: wasCompressed,
            uploadMethod: (isVideo || finalFileSize > 5 * 1024 * 1024) ? 'stream' : 'standard',
        };

        // Clean up temp files after successful upload
        setTimeout(async () => {
            for (const file of filesToCleanup) {
                await safeDeleteFile(file);
            }
        }, 2000);

        res.status(201).json(response);

    } catch (err) {
        console.error('Upload error details:', err);

        // Clean up temp files on error
        setTimeout(async () => {
            for (const file of filesToCleanup) {
                await safeDeleteFile(file);
            }
        }, 1000);

        if (err.message && err.message.includes('timeout')) {
            return res.status(408).json({
                success: false,
                message: 'Upload timeout - please try again.',
            });
        }

        if (err.message && err.message.includes('File size too large')) {
            return res.status(413).json({
                success: false,
                message: 'File size exceeds Cloudinary\'s 10MB limit even after compression. Please use a smaller image.',
            });
        }

        if (err.message && err.message.includes('Invalid image file')) {
            return res.status(400).json({
                success: false,
                message: 'Invalid image file format.',
            });
        }

        res.status(500).json({
            success: false,
            message: 'Upload failed: ' + err.message,
        });
    }
};





