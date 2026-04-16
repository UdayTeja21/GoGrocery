const bannerRepository = require('../repositories/bannerRepository');

class BannerService {
    async getActiveBanners() {
        return await bannerRepository.findAllActive();
    }
}

module.exports = new BannerService();
