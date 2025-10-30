const express = require('express');
const ProductsController = require('../controllers/productsController');

const router = express.Router();

/**
 * GET /products
 * Returns all products from mock data
 * @returns {Array} Array of product objects
 */
router.get('/', ProductsController.getAllProducts);

/**
 * GET /products/:id
 * Returns a single product by ID
 * @param {number} id - Product ID
 * @returns {Object} Product object
 */
router.get('/:id', ProductsController.getProductById);

module.exports = router;