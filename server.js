require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/categories', require('./routes/categories'));
app.use('/api/colors', require('./routes/colors'));
app.use('/api/inventory', require('./routes/inventory'));
app.use('/api/orders', require('./routes/orders'));

// Health route
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Inventory Management API is running',
        timestamp: new Date().toISOString()
    });
});

// Error middleware
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({
        message: 'Something went wrong!'
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});