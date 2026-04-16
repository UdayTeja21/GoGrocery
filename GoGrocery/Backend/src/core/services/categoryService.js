const categoryRepository = require('../repositories/categoryRepository');

class CategoryService {
    async getAllCategories() {
        return await categoryRepository.findAll();
    }

    async createCategory(data) {
        // Add slugification logic if needed
        return await categoryRepository.create(data);
    }
}

module.exports = new CategoryService();
