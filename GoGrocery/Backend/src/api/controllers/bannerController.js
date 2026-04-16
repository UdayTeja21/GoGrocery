const bannerService = require('../../core/services/bannerService');

class BannerController {
    async getBanners(req, res, next) {
        try {
            const banners = await bannerService.getActiveBanners();
            res.status(200).json({ status: 'success', data: banners });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = new BannerController();
