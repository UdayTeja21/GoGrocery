const express = require('express');
const orderController = require('../controllers/orderController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.use(auth); // Protect all order routes

router.get('/my-orders', orderController.getMyOrders);
router.post('/', orderController.placeOrder);
router.get('/:id', orderController.getOrder);
router.patch('/:id/status', orderController.updateStatus);

module.exports = router;
