const Category = require('../../models/categoryModel');

class CategoryRepository {
    async findAll() {
        return await Category.find().populate('products').sort({ name: 1 });
    }

    async findBySlug(slug) {
        return await Category.findOne({ slug }).populate('products');
    }

    async create(data) {
        return await Category.create(data);
    }
}

module.exports = new CategoryRepository();
