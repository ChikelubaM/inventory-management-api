require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');

const productRoute = require('./routes/productRoute');
const userRoute = require('./routes/userRoute')

const app = express();

// DB
connectDB();

app.use(express.json());

// Routes
app.use('/api', userRoute);
app.use('/api', productRoute);

app.listen(process.env.PORT, () => {
    console.log(`server running on port ${process.env.PORT}`);
});

