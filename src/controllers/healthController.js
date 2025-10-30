/**
 * Health Controller
 * Handles health check and API status endpoints
 */
class HealthController {
  /**
   * Health check endpoint
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @returns {Object} JSON response with API status
   */
  static getHealthStatus(req, res) {
    res.json({ 
      message: 'API is running successfully',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development'
    });
  }
}

module.exports = HealthController;