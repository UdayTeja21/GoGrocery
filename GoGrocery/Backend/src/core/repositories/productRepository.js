const Product = require('../../models/productModel');

class ProductRepository {
    async findAll(filter = {}, sort = { createdAt: -1 }) {
        return await Product.find(filter).populate('category').sort(sort);
    }

    async findById(id) {
        return await Product.findById(id).populate('category');
    }

    async search(query) {
        return await Product.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { description: { $regex: query, $options: 'i' } }
            ],
            isAvailable: true
        }).populate('category');
    }

    async findByCategory(categoryId) {
        return await Product.find({ category: categoryId, isAvailable: true }).populate('category');
    }

    async updateStock(id, quantity) {
        return await Product.findByIdAndUpdate(
            id,
            { $inc: { stock: quantity } },
            { new: true, runValidators: true }
        );
    }

    async create(data) {
        return await Product.create(data);
    }
}

module.exports = new ProductRepository();
