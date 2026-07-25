require('dotenv').config();
const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// Allow common local dev ports by default (you can override with CLIENT_URL)
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173,http://localhost:5174';

app.use(
  cors({
    origin: clientUrl.split(',').map((url) => url.trim()),
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
