const router = require('express').Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Middleware to verify token
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
        req.user = decoded;
        next();
    } catch (e) {
        res.status(400).json({ message: 'Token is not valid' });
    }
};

// Get Cart
router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('cart.foodId');
        res.json(user.cart);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Sync/Update Cart
router.put('/', auth, async (req, res) => {
    try {
        const { cart } = req.body; // Expects array of { foodId, quantity }

        const user = await User.findById(req.user.id);
        user.cart = cart;
        await user.save();

        // Return populated cart
        const populatedUser = await User.findById(req.user.id).populate('cart.foodId');

        res.json(populatedUser.cart);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
