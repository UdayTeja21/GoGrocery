const express = require('express');
const cors = require('cors');
require('express-async-errors');
const productRoutes = require('./api/routes/productRoutes');
const categoryRoutes = require('./api/routes/categoryRoutes');
const orderRoutes = require('./api/routes/orderRoutes');
const adminRoutes = require('./api/routes/adminRoutes');
const bannerRoutes = require('./api/routes/bannerRoutes');
const authRoutes = require('./api/routes/authRoutes');
const paymentRoutes = require('./api/routes/paymentRoutes');
const errorHandler = require('./api/middlewares/errorHandler');
const AppError = require('./utils/AppError');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Inject Socket.io into request
app.use((req, res, next) => {
    req.io = app.get('io');
    next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/payments', paymentRoutes);

// 404 handler
app.all('*', (req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global error handler
app.use(errorHandler);

module.exports = app;
