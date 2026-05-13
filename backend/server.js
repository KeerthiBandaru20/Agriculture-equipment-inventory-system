const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

connectDB(process.env.MONGO_URI);

app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/equipment', require('./routes/equipment'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/reports', require('./routes/reports'));

// Serve frontend build in production (optional)
app.use('/docs', express.static(path.join(__dirname, '../frontend/public')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on ${PORT}`));
