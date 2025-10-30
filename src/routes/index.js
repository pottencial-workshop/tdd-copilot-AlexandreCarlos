const express = require('express');
const healthRoutes = require('./health');
const productsRoutes = require('./products');

const router = express.Router();

/**
 * Routes configuration
 * Centralizes all API routes for better organization and scalability
 */

// Health check routes
router.use('/', healthRoutes);

// Products routes
router.use('/products', productsRoutes);

module.exports = router;