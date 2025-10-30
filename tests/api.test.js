const request = require('supertest');
const app = require('../src/index');

describe('API Endpoints', () => {
  describe('GET /', () => {
    test('should return welcome message with endpoints info', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);

      expect(response.body).toHaveProperty('message', 'API is running successfully');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
      expect(response.body).toHaveProperty('environment');
      expect(typeof response.body.uptime).toBe('number');
    });
  });

  describe('GET /products', () => {
    test('should return all products with correct structure', async () => {
      const response = await request(app)
        .get('/products')
        .expect(200);

      // Verificar se a resposta é um array
      expect(Array.isArray(response.body)).toBe(true);
      
      // Verificar se tem produtos
      expect(response.body.length).toBeGreaterThan(0);
      
      // Verificar estrutura do primeiro produto
      const firstProduct = response.body[0];
      expect(firstProduct).toHaveProperty('id');
      expect(firstProduct).toHaveProperty('name');
      expect(firstProduct).toHaveProperty('price');
      
      // Verificar tipos dos dados
      expect(typeof firstProduct.id).toBe('number');
      expect(typeof firstProduct.name).toBe('string');
      expect(typeof firstProduct.price).toBe('number');
    });

    test('should return exactly 5 products', async () => {
      const response = await request(app)
        .get('/products')
        .expect(200);

      expect(response.body).toHaveLength(5);
    });

    test('should return products with expected data', async () => {
      const response = await request(app)
        .get('/products')
        .expect(200);

      const expectedProducts = [
        { "id": 1, "name": "Notebook", "price": 3500.00 },
        { "id": 2, "name": "Mouse", "price": 120.50 },
        { "id": 3, "name": "Teclado", "price": 230.00 },
        { "id": 4, "name": "Monitor", "price": 899.99 },
        { "id": 5, "name": "Headset", "price": 299.90 }
      ];

      expect(response.body).toEqual(expectedProducts);
    });

    test('should return correct content-type header', async () => {
      const response = await request(app)
        .get('/products')
        .expect(200);

      expect(response.headers['content-type']).toMatch(/application\/json/);
    });

    test('should handle large number of concurrent requests', async () => {
      const requests = Array(10).fill().map(() => 
        request(app).get('/products').expect(200)
      );

      const responses = await Promise.all(requests);
      
      responses.forEach(response => {
        expect(response.body).toHaveLength(5);
        expect(Array.isArray(response.body)).toBe(true);
      });
    });
  });
});