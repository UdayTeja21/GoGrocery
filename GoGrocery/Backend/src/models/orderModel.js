const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
            quantity: { type: Number, required: true },
            price: { type: Number, required: true }
        }
    ],
    totalAmount: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    payableAmount: { type: Number, required: true },
    paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
    orderStatus: {
        type: String,
        enum: ['Placed', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'],
        default: 'Placed'
    },
    deliveryAddress: {
        name: String,
        type: String,
        houseNo: String,
        street: String,
        landmark: String,
        city: String,
        pincode: String,
        phone: String
    },
    deliverySlot: {
        date: Date,
        time: String // e.g., "10:00 AM - 12:00 PM"
    },
    couponUsed: { type: String },
    tracking: {
        lat: Number,
        lng: Number
    },
    statusHistory: [
        {
            status: String,
            timestamp: { type: Date, default: Date.now },
            comment: String
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
