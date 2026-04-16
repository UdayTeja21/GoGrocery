const express = require('express');
const productController = require('../controllers/productController');
const auth = require('../middlewares/auth');
const multer = require('multer');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/', auth, upload.single('image'), productController.createProduct);
router.get('/', productController.getAllProducts);
router.get('/search', productController.searchProducts);
router.get('/:id', productController.getProduct);
router.get('/category/:categoryId', productController.getProductsByCategory);

module.exports = router;
