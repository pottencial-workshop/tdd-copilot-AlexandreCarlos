const express = require('express');
const HealthController = require('../controllers/healthController');

const router = express.Router();

/**
 * GET /
 * Health check endpoint
 * @returns {Object} API status message
 */
router.get('/', HealthController.getHealthStatus);

module.exports = router;