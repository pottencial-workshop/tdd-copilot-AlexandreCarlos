# API de Produtos - Arquitetura Escalável

## Estrutura de Pastas

```
src/
├── index.js                 # Ponto de entrada principal da aplicação
├── products.mock.json       # Dados mockados de produtos
├── controllers/             # Lógica de negócio
│   ├── healthController.js  # Controller para health checks
│   └── productsController.js # Controller para produtos
├── middleware/              # Middlewares customizados
│   ├── errorHandler.js      # Tratamento centralizado de erros
│   └── requestLogger.js     # Log de requisições
└── routes/                  # Definição de rotas
    ├── index.js            # Centralizador de todas as rotas
    ├── health.js           # Rotas de health check
    └── products.js         # Rotas de produtos
```

## Arquitetura Escalável

### 1. **Separação de Responsabilidades**
- **Controllers**: Contêm a lógica de negócio
- **Routes**: Definem apenas os endpoints e delegam para controllers
- **Middleware**: Funcionalidades transversais (logs, erros, etc.)

### 2. **Middlewares Customizados**
- **requestLogger**: Log detalhado de todas as requisições
- **errorHandler**: Tratamento centralizado e padronizado de erros

### 3. **Controllers Organizados**
- **HealthController**: Gerencia status da API e health checks
- **ProductsController**: Gerencia operações com produtos (CRUD futuro)

### 4. **Rotas Modulares**
- Cada domínio tem seu próprio arquivo de rotas
- Centralização via `routes/index.js`
- Fácil adição de novos endpoints

## Endpoints Disponíveis

### Health Check
- `GET /` - Status da API com informações detalhadas

### Produtos
- `GET /products` - Lista todos os produtos
- `GET /products/:id` - Busca produto por ID (implementado para futuro uso)

## Vantagens da Arquitetura

### ✅ **Escalabilidade**
- Fácil adição de novos controllers, routes e middlewares
- Separação clara de responsabilidades
- Estrutura preparada para crescimento

### ✅ **Manutenibilidade**
- Código organizado em módulos específicos
- Cada arquivo tem uma responsabilidade clara
- Fácil localização e modificação de funcionalidades

### ✅ **Testabilidade**
- Controllers podem ser testados isoladamente
- Middlewares podem ser testados independentemente
- Estrutura facilita mocking e testes unitários

### ✅ **Flexibilidade**
- Middleware opcional baseado em environment
- Error handling centralizado e customizável
- Logging configurável

## Próximos Passos para Expansão

1. **Adicionar novos recursos**:
   ```javascript
   // src/controllers/usersController.js
   // src/routes/users.js
   ```

2. **Implementar validação**:
   ```javascript
   // src/middleware/validation.js
   ```

3. **Adicionar autenticação**:
   ```javascript
   // src/middleware/auth.js
   ```

4. **Integrar banco de dados**:
   ```javascript
   // src/models/
   // src/database/
   ```

5. **Documentação da API**:
   ```javascript
   // Swagger/OpenAPI integration
   ```

Esta estrutura fornece uma base sólida para uma API que pode crescer mantendo a qualidade e organização do código.