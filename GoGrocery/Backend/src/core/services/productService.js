const productRepository = require('../repositories/productRepository');
const AppError = require('../../utils/AppError');

class ProductService {
    async getAllProducts(filter = {}) {
        const queryFilter = { isAvailable: true, ...filter };
        return await productRepository.findAll(queryFilter);
    }

    async createProduct(productData) {
        return await productRepository.create(productData);
    }

    async getProductById(id) {
        const product = await productRepository.findById(id);
        if (!product) throw new AppError('Product not found', 404);
        return product;
    }

    async search(query) {
        if (!query) throw new AppError('Query is required', 400);
        return await productRepository.search(query);
    }

    async getByCategory(categoryId) {
        return await productRepository.findByCategory(categoryId);
    }

    async validateStock(productId, quantity) {
        const product = await productRepository.findById(productId);
        if (!product) throw new AppError('Product not found', 404);
        if (product.stock < quantity) {
            throw new AppError(`Only ${product.stock} items left for ${product.name}`, 400);
        }
        return product;
    }
}

module.exports = new ProductService();
