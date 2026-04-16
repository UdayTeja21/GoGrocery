const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
    title: { type: String, required: true },
    image: { type: String, required: true },
    link: { type: String }, // Can be a category ID or product ID
    type: { type: String, enum: ['Category', 'Product', 'External'], default: 'Category' },
    isActive: { type: Boolean, default: true },
    priority: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Banner', bannerSchema);
