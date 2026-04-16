const orderRepository = require('../repositories/orderRepository');
const productService = require('./productService');
const AppError = require('../../utils/AppError');

class OrderService {
    async placeOrder(userId, orderData) {
        // 1. Validate items and stock
        for (const item of orderData.items) {
            await productService.validateStock(item.product, item.quantity);
        }

        // 2. Create order
        const order = await orderRepository.create({
            user: userId,
            ...orderData,
            statusHistory: [{ status: 'Placed', comment: 'Order placed successfully' }]
        });

        // 3. Deduct stock
        for (const item of orderData.items) {
            await productService.updateStock(item.product, -item.quantity);
        }

        return order;
    }

    async getOrderDetails(id) {
        const order = await orderRepository.findById(id);
        if (!order) throw new AppError('Order not found', 404);
        return order;
    }

    async updateStatus(id, status, comment) {
        return await orderRepository.updateStatus(id, status, comment);
    }

    async getMyOrders(userId) {
        return await orderRepository.findByUser(userId);
    }
}

module.exports = new OrderService();
