const router = require('express').Router();
const Food = require('../models/Food');

// Get all food items
router.get('/', async (req, res) => {
    try {
        const foods = await Food.find();
        res.json(foods);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Seed data
router.get('/seed', async (req, res) => {
    const sampleFoods = [
        {
            name: 'Gourmet Burger',
            price: 12.99,
            description: 'Juicy beef patty with swiss cheese and caramelized onions.',
            imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
            category: 'Main'
        },
        {
            name: 'Margherita Pizza',
            price: 14.50,
            description: 'Classic tomato and mozzarella with fresh basil.',
            imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
            category: 'Main'
        },
        {
            name: 'Caesar Salad',
            price: 9.99,
            description: 'Crisp romaine lettuce with parmesan and croutons.',
            imageUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80',
            category: 'Starters'
        },
        {
            name: 'Sushi Platter',
            price: 24.00,
            description: 'Assorted fresh sushi rolls and nigiri.',
            imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
            category: 'Main'
        },
        {
            name: 'Chocolate Lava Cake',
            price: 8.50,
            description: 'Warm chocolate cake with a molten center.',
            imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e304abd?auto=format&fit=crop&w=800&q=80',
            category: 'Dessert'
        },
        {
            name: 'Pasta Carbonara',
            price: 13.50,
            description: 'Creamy pasta with pancetta and black pepper.',
            imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80',
            category: 'Main'
        }
    ];

    try {
        await Food.deleteMany({}); // Clear existing
        await Food.insertMany(sampleFoods);
        res.json({ message: 'Database seeded successfully with sample data' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
