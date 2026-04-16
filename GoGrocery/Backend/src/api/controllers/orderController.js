const orderService = require('../../core/services/orderService');

class OrderController {
    async placeOrder(req, res, next) {
        try {
            // Assuming userId comes from auth middleware
            const userId = req.user.id;
            const order = await orderService.placeOrder(userId, req.body);
            res.status(201).json({ status: 'success', data: order });
        } catch (err) {
            next(err);
        }
    }

    async getOrder(req, res, next) {
        try {
            const order = await orderService.getOrderDetails(req.params.id);
            res.status(200).json({ status: 'success', data: order });
        } catch (err) {
            next(err);
        }
    }

    async updateStatus(req, res, next) {
        try {
            const { status, comment } = req.body;
            const order = await orderService.updateStatus(req.params.id, status, comment);

            // Emit socket event for real-time tracking
            if (req.io) {
                req.io.to(req.params.id).emit('orderStatusUpdate', order);
            }

            res.status(200).json({ status: 'success', data: order });
        } catch (err) {
            next(err);
        }
    }

    async getMyOrders(req, res, next) {
        try {
            const orders = await orderService.getMyOrders(req.user.id);
            res.status(200).json({ status: 'success', results: orders.length, data: orders });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new OrderController();
