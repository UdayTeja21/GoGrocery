const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { 
    register, 
    login, 
    getMe, 
    addAddress, 
    updateAddress, 
    deleteAddress, 
    setDefaultAddress 
} = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);

// Protected routes
router.use(auth);
router.get('/me', getMe);
router.post('/address', addAddress);
router.patch('/address/:id', updateAddress);
router.delete('/address/:id', deleteAddress);
router.patch('/address/:id/default', setDefaultAddress);

module.exports = router;
