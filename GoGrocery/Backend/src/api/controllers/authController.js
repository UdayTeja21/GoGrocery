const jwt = require('jsonwebtoken');
const User = require('../../models/userModel');
const AppError = require('../../utils/AppError');

const signToken = (id) =>
    jwt.sign({ id }, process.env.JWT_SECRET || process.env.SECRET_KEY, { expiresIn: '30d' });

// POST /api/auth/register
exports.register = async (req, res, next) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
        return next(new AppError('Name, email, and password are required.', 400));
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
        return next(new AppError('An account with this email already exists.', 409));
    }

    const allowedRoles = ['customer', 'shopOwner'];
    const userRole = allowedRoles.includes(role) ? role : 'customer';

    const user = await User.create({
        name,
        username: email.split('@')[0],
        email: email.toLowerCase(),
        password,
        role: userRole,
    });

    const token = signToken(user._id);

    res.status(201).json({
        status: 'success',
        token,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    });
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new AppError('Email and password are required.', 400));
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
        return next(new AppError('Invalid email or password.', 401));
    }

    const token = signToken(user._id);

    res.json({
        status: 'success',
        token,
        user: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    });
};

// GET /api/auth/me
exports.getMe = async (req, res, next) => {
    // req.user is already populated by auth middleware
    res.json({ status: 'success', user: req.user });
};

// Address Management
exports.addAddress = async (req, res, next) => {
    try {
        console.log('[DEBUG] addAddress body:', req.body);
        const user = await User.findById(req.user.id);
        if (!user) return next(new AppError('User not found', 404));

        user.addresses.push(req.body);
        
        // If it's the first address, make it default
        if (user.addresses.length === 1) {
            user.addresses[0].isDefault = true;
        }
        
        await user.save();
        res.status(200).json({ status: 'success', data: user.addresses });
    } catch (err) {
        console.error('[DEBUG] addAddress error:', err);
        next(err);
    }
};

exports.updateAddress = async (req, res, next) => {
    try {
        console.log('[DEBUG] updateAddress:', req.params.id, req.body);
        const user = await User.findById(req.user.id);
        if (!user) return next(new AppError('User not found', 404));

        const address = user.addresses.id(req.params.id);
        if (!address) return next(new AppError('Address not found', 404));

        address.set(req.body);
        await user.save();
        res.status(200).json({ status: 'success', data: user.addresses });
    } catch (err) {
        console.error('[DEBUG] updateAddress error:', err);
        next(err);
    }
};

exports.deleteAddress = async (req, res, next) => {
    try {
        console.log('[DEBUG] deleteAddress:', req.params.id);
        const user = await User.findById(req.user.id);
        if (!user) return next(new AppError('User not found', 404));

        user.addresses.pull(req.params.id);
        await user.save();
        res.status(200).json({ status: 'success', data: user.addresses });
    } catch (err) {
        console.error('[DEBUG] deleteAddress error:', err);
        next(err);
    }
};

exports.setDefaultAddress = async (req, res, next) => {
    try {
        console.log('[DEBUG] setDefaultAddress:', req.params.id);
        const user = await User.findById(req.user.id);
        if (!user) return next(new AppError('User not found', 404));

        user.addresses.forEach(addr => {
            addr.isDefault = (addr._id.toString() === req.params.id);
        });
        await user.save();
        res.status(200).json({ status: 'success', data: user.addresses });
    } catch (err) {
        console.error('[DEBUG] setDefaultAddress error:', err);
        next(err);
    }
};
