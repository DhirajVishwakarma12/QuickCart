const express = require('express');
const authRoutes = require('./routes/index');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors())
app.use(express.urlencoded({ extended: false }));
app.use('/api', authRoutes);

module.exports = app;