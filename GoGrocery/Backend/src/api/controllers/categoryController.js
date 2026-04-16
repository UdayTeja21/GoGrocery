const categoryService = require('../../core/services/categoryService');

class CategoryController {
    async getAllCategories(req, res, next) {
        try {
            const categories = await categoryService.getAllCategories();
            res.status(200).json({ status: 'success', results: categories.length, data: categories });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new CategoryController();
