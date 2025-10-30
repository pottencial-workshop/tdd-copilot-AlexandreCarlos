const express = require('express');
const routes = require('./routes');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Request logging middleware (only in development)
if (process.env.NODE_ENV !== 'test') {
  app.use(requestLogger);
}

// Middleware to parse JSON
app.use(express.json());

// Use centralized routes
app.use('/', routes);

// Error handling middleware (must be last)
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📊 Acesse a API em: http://localhost:${PORT}`);
    console.log(`📦 Produtos disponíveis em: http://localhost:${PORT}/products`);
    console.log(`🔍 Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

module.exports = app;