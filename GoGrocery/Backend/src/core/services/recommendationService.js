const productRepository = require('../repositories/productRepository');

class RecommendationService {
    async getRecommendedProducts(userId) {
        // Basic recommendation: Top rated or Featured products
        // For production, this could use collaborative filtering or user history
        return await productRepository.findAll({ isFeatured: true }, { 'ratings.average': -1 });
    }

    async getSimilarProducts(productId) {
        const product = await productRepository.findById(productId);
        if (!product) return [];

        return await productRepository.findAll(
            {
                category: product.category,
                _id: { $ne: productId }
            },
            { 'ratings.average': -1 }
        );
    }
}

module.exports = new RecommendationService();
