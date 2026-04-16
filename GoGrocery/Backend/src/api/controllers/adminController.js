const adminService = require('../../core/services/adminService');

class AdminController {
    async getStats(req, res, next) {
        try {
            const stats = await adminService.getDashboardStats();
            res.status(200).json({ status: 'success', data: stats });
        } catch (err) {
            next(err);
        }
    }

    async updateStock(req, res, next) {
        try {
            const { quantity } = req.body;
            const product = await adminService.updateInventory(req.params.id, quantity);
            res.status(200).json({ status: 'success', data: product });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new AdminController();
