// Importar mocks primeiro
import './mock-database.js';

// Configurações globais
jest.setTimeout(30000);

// Mock global do console para testes mais limpos
global.console = {
  log: jest.fn(),
  error: jest.fn(),
  warn: jest.fn(),
  info: jest.fn(),
  debug: jest.fn()
};

// Mock para evitar problemas com timezone
process.env.TZ = 'UTC';

// Variáveis de ambiente de teste
process.env.NODE_ENV = 'test';