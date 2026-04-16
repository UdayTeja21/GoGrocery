const Banner = require('../../models/bannerModel');

class BannerRepository {
    async findAllActive() {
        return await Banner.find({ isActive: true }).sort({ priority: -1 });
    }

    async create(data) {
        return await Banner.create(data);
    }
}

module.exports = new BannerRepository();
