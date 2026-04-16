const couponRepository = require('../repositories/couponRepository');
const AppError = require('../../utils/AppError');

class CouponService {
    async validateCoupon(code, orderAmount) {
        const coupon = await couponRepository.findByCode(code);
        if (!coupon) throw new AppError('Invalid or expired coupon', 400);

        if (new Date() > coupon.expiryDate) {
            throw new AppError('Coupon has expired', 400);
        }

        if (orderAmount < coupon.minOrderAmount) {
            throw new AppError(`Minimum order amount of ₹${coupon.minOrderAmount} required for this coupon`, 400);
        }

        if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
            throw new AppError('Coupon usage limit reached', 400);
        }

        let discount = 0;
        if (coupon.discountType === 'Percentage') {
            discount = (orderAmount * coupon.discountValue) / 100;
            if (coupon.maxDiscount && discount > coupon.maxDiscount) {
                discount = coupon.maxDiscount;
            }
        } else {
            discount = coupon.discountValue;
        }

        return { coupon, discount };
    }

    async applyCoupon(code) {
        return await couponRepository.incrementUsage(code);
    }
}

module.exports = new CouponService();
