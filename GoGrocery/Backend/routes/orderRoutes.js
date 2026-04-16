const express = require('express');
const Order = require('../models/orderModel');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// ✅ Place an Order
router.post('/place', authMiddleware, async (req, res) => {
    try {
        const { items, totalPrice } = req.body;
        if (!items || items.length === 0) return res.status(400).json({ message: "Order cannot be empty" });

        const newOrder = new Order({
            userId: req.user._id,
            items,
            totalPrice
        });

        await newOrder.save();
        res.status(201).json({ message: "Order placed successfully", order: newOrder });
    } catch (error) {
        res.status(500).json({ message: "Error placing order", error });
    }
});

// ✅ Fetch Orders for the Logged-in User
router.get('/', authMiddleware, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user._id }).populate("items.productId", "name price");
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: "Error fetching orders", error });
    }
});

module.exports = router;
