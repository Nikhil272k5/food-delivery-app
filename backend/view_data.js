const mongoose = require('mongoose');
const User = require('./models/User');
const Food = require('./models/Food');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/food-delivery')
    .then(async () => {
        console.log('--- FOOD ITEMS ---');
        const foods = await Food.find();
        console.log(JSON.stringify(foods, null, 2));

        console.log('\n--- USERS & CARTS ---');
        const users = await User.find().populate('cart.foodId');
        console.log(JSON.stringify(users, null, 2));

        mongoose.connection.close();
    })
    .catch(err => {
        console.error(err);
        mongoose.connection.close();
    });
