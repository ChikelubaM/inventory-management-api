require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const productRoutes = require('./routes/productRoute');

const app = express();

// DB
connectDB();

app.use(express.json());

// Routes
app.use('/api', productRoutes);

app.listen(process.env.PORT, () => {
    console.log('server running on port $(process.env.PORT)');
});

