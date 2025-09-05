// Mock global do banco de dados para testes
const mockExecute = jest.fn();

jest.mock('../src/config/database.js', () => ({
  __esModule: true,
  default: {
    execute: mockExecute
  },
  testConnection: jest.fn().mockResolvedValue(true)
}));

jest.mock('../src/config/envConfig.js', () => ({
  __esModule: true,
  default: {
    env: 'test',
    port: 3001, // Porta diferente para testes
    db: {
      host: 'localhost',
      user: 'root',
      password: 'password',
      database: 'todo_db_test',
      port: 3306
    },
    rateLimit: {
      windowMs: 900000,
      max: 100
    }
  }
}));

// Mock para logger
jest.mock('../src/utils/logger.js', () => ({
  __esModule: true,
  default: {
    info: jest.fn(),
    error: jest.fn(),
    warn: jest.fn()
  }
}));

// Exportar o mock para uso nos testes
export { mockExecute };