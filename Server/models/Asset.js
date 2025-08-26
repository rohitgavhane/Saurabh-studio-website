const mongoose = require('mongoose');

const AssetSchema = new mongoose.Schema({
    public_id: { type: String, required: true }, // From Cloudinary
    secure_url: { type: String, required: true }, // From Cloudinary
    asset_type: {
        type: String,
        enum: ['image', 'video'],
        default: 'image'
    },
    wedding: { type: mongoose.Schema.Types.ObjectId, ref: 'Wedding', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Asset', AssetSchema);