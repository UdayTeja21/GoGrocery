const orderRepository = require('../repositories/orderRepository');
const productRepository = require('../repositories/productRepository');

class AdminService {
    async getDashboardStats() {
        const orderStats = await orderRepository.getAnalytics();
        const lowStockProducts = await productRepository.findAll({ stock: { $lt: 10 } });

        // Additional logic for charts can go here
        return {
            revenue: orderStats[0]?.totalSales || 0,
            totalOrders: orderStats[0]?.totalOrders || 0,
            lowStockCount: lowStockProducts.length,
            lowStockProducts
        };
    }

    async updateInventory(productId, quantity) {
        return await productRepository.updateStock(productId, quantity);
    }
}

module.exports = new AdminService();
