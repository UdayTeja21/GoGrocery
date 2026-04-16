const express = require('express');
const adminController = require('../controllers/adminController');

const router = express.Router();

router.get('/stats', adminController.getStats);
router.patch('/inventory/:id', adminController.updateStock);

module.exports = router;
