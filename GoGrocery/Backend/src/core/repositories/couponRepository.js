const Coupon = require('../../models/couponModel');

class CouponRepository {
    async findByCode(code) {
        return await Coupon.findOne({ code, isActive: true });
    }

    async incrementUsage(code) {
        return await Coupon.findOneAndUpdate(
            { code },
            { $inc: { usedCount: 1 } },
            { new: true }
        );
    }
}

module.exports = new CouponRepository();
