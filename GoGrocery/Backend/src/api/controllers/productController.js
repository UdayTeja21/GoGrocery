const productService = require('../../core/services/productService');
const Category = require('../../models/categoryModel');

class ProductController {
    async getAllProducts(req, res, next) {
        try {
            const { category, isFeatured } = req.query;
            const filter = {};
            if (category) filter.category = category;
            if (isFeatured) filter.isFeatured = isFeatured === 'true';
            
            const products = await productService.getAllProducts(filter);
            res.status(200).json({ status: 'success', results: products.length, data: products });
        } catch (err) {
            next(err);
        }
    }

    async createProduct(req, res, next) {
        try {
            // Assign the shopOwner from the authenticated user
            const productData = { ...req.body, shopOwner: req.user?.id };
            
            // Generate a random mock placeholder since we are not persisting images to disk
            productData.image = 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400'; 

            // Lookup Category ObjectId from String Name
            if (productData.category && typeof productData.category === 'string') {
                let categoryDoc = await Category.findOne({ name: { $regex: new RegExp(`^${productData.category}$`, 'i') } });
                if (!categoryDoc) {
                    categoryDoc = await Category.create({ 
                         name: productData.category, 
                         slug: productData.category.toLowerCase().replace(/ /g, '-'), 
                         image: 'https://via.placeholder.com/150' 
                    });
                }
                productData.category = categoryDoc._id;
            }

            if(!productData.description) productData.description = "No description provided.";

            const product = await productService.createProduct(productData);
            res.status(201).json({ status: 'success', data: product });
        } catch (err) {
            next(err);
        }
    }

    async getProduct(req, res, next) {
        try {
            const product = await productService.getProductById(req.params.id);
            res.status(200).json({ status: 'success', data: product });
        } catch (err) {
            next(err);
        }
    }

    async searchProducts(req, res, next) {
        try {
            const { q } = req.query;
            const products = await productService.search(q);
            res.status(200).json({ status: 'success', results: products.length, data: products });
        } catch (err) {
            next(err);
        }
    }

    async getProductsByCategory(req, res, next) {
        try {
            const products = await productService.getByCategory(req.params.categoryId);
            res.status(200).json({ status: 'success', results: products.length, data: products });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new ProductController();
