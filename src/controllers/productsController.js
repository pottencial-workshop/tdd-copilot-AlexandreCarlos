const products = require('../products.mock.json');

/**
 * Products Controller
 * Handles all business logic related to products
 */
class ProductsController {
  /**
   * Get all products
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @returns {Object} JSON response with products array
   */
  static getAllProducts(req, res) {
    try {
      // Add response headers for better API consistency
      res.setHeader('Content-Type', 'application/json');
      
      // Return products with proper HTTP status
      res.status(200).json(products);
    } catch (error) {
      // Error handling for unexpected issues
      console.error('Error fetching products:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: 'Unable to fetch products'
      });
    }
  }

  /**
   * Get product by ID (for future implementation)
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @returns {Object} JSON response with single product
   */
  static getProductById(req, res) {
    try {
      const { id } = req.params;
      const product = products.find(p => p.id === parseInt(id));
      
      if (!product) {
        return res.status(404).json({
          error: 'Product not found',
          message: `Product with ID ${id} does not exist`
        });
      }
      
      res.status(200).json(product);
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        message: 'Unable to fetch product'
      });
    }
  }
}

module.exports = ProductsController;