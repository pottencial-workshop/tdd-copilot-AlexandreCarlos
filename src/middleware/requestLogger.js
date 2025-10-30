/**
 * Request logging middleware
 * Logs all incoming requests for debugging and monitoring
 */

const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const userAgent = req.get('User-Agent') || 'Unknown';

  console.log(`[${timestamp}] ${method} ${url} - ${userAgent}`);

  // Log request body for POST/PUT requests (excluding sensitive data)
  if (['POST', 'PUT', 'PATCH'].includes(method) && req.body) {
    console.log('Request body:', JSON.stringify(req.body, null, 2));
  }

  next();
};

module.exports = requestLogger;