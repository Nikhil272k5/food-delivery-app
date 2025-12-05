const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const serverless = require('serverless-http');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const foodRouter = require('./routes/food');
const authRouter = require('./routes/auth');
const cartRouter = require('./routes/cart');

app.use('/api/foods', foodRouter);
app.use('/api/auth', authRouter);
app.use('/api/cart', cartRouter);

app.get('/', (req, res) => {
    res.send('Food Delivery API is running');
});

// Database Connection (Optimized for Lambda)
let isConnected;

const connectToDatabase = async () => {
    if (isConnected) {
        console.log('Using existing database connection');
        return Promise.resolve();
    }

    console.log('Using new database connection');
    try {
        const db = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/food-delivery');
        isConnected = db.connections[0].readyState;
    } catch (err) {
        console.error('MongoDB connection error:', err);
    }
};

// Start Server (If running locally)
if (require.main === module) {
    connectToDatabase().then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    });
}

// Netlify Function Handler
module.exports.handler = async (event, context) => {
    context.callbackWaitsForEmptyEventLoop = false; // Important for MongoDB
    await connectToDatabase();
    const handler = serverless(app);
    return handler(event, context);
};
