const Order = require('../../models/orderModel');

class OrderRepository {
    async create(data) {
        return await Order.create(data);
    }

    async findById(id) {
        return await Order.findById(id).populate('user').populate('items.product');
    }

    async findByUser(userId) {
        return await Order.find({ user: userId }).sort({ createdAt: -1 });
    }

    async updateStatus(id, status, comment) {
        return await Order.findByIdAndUpdate(
            id,
            {
                $set: { orderStatus: status },
                $push: { statusHistory: { status, comment } }
            },
            { new: true }
        );
    }

    async getAnalytics() {
        return await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalSales: { $sum: '$payableAmount' },
                    totalOrders: { $sum: 1 }
                }
            }
        ]);
    }
}

module.exports = new OrderRepository();
