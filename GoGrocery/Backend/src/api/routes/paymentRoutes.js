const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');

// Dummy Payment Intent
router.post('/create-intent', auth, (req, res) => {
    const { amount } = req.body;
    
    // Simulating a fake client secret and success for dummy payment integration
    res.status(200).json({
        status: 'success',
        clientSecret: `dummy_secret_${Date.now()}_for_amount_${amount}`
    });
});

module.exports = router;
