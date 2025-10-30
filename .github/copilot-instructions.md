# Instruções do Copilot

## Desenvolvimento Orientado por Testes (TDD) para Endpoints de API

Ao criar endpoints de API, sempre siga a metodologia de Desenvolvimento Orientado por Testes (TDD):

### 1. Fase Vermelha - Escreva Testes que Falham Primeiro
- Escreva casos de teste abrangentes antes de implementar qualquer lógica do endpoint
- Inclua testes para:
    - Cenários de caminho feliz
    - Casos extremos e condições de erro
    - Validação de entrada
    - Autenticação/autorização (se aplicável)
    - Formato de resposta e códigos de status

### 2. Fase Verde - Escreva Código Mínimo para Passar nos Testes
- Implemente o código mais simples que faça todos os testes passarem
- Foque na funcionalidade em vez da otimização
- Garanta que todos os casos de teste sejam satisfeitos

### 3. Fase de Refatoração - Melhore a Qualidade do Código
- Limpe o código mantendo os testes verdes
- Aplique padrões de design e boas práticas
- Otimize a performance se necessário
- Mantenha a cobertura de testes

### Requisitos da Estrutura de Testes
- Use nomes de teste descritivos que expliquem o cenário
- Siga o padrão Arrange-Act-Assert (Organizar-Agir-Verificar)
- Mocke dependências externas
- Teste cenários de sucesso e falha
- Valide estrutura de resposta, códigos de status e mensagens de erro

### Categorias de Exemplo para Testes de Endpoints
- **Validação de Entrada**: Campos obrigatórios, tipos de dados, validação de formato
- **Lógica de Negócio**: Funcionalidade e regras principais
- **Tratamento de Erros**: Entradas inválidas, erros do servidor, cenários não encontrados
- **Segurança**: Autenticação, autorização, sanitização de entrada
- **Integração**: Operações de banco de dados, chamadas de API externas

Sempre comece com testes, depois implemente o endpoint para satisfazer esses testes.