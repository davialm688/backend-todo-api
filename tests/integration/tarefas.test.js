// Mock do banco de dados antes de importar
jest.mock('../../src/config/database.js', () => ({
  execute: jest.fn(),
  testConnection: jest.fn().mockResolvedValue(true)
}));

// Mock do envConfig
jest.mock('../../src/config/envConfig.js', () => ({
  env: 'test',
  port: 3001,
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
}));

// Mock do logger
jest.mock('../../src/utils/logger.js', () => ({
  info: jest.fn(),
  error: jest.fn(),
  warn: jest.fn()
}));

import request from 'supertest';
import app from '../../src/app.js';

describe('API de Tarefas - Integration Tests', () => {
  let mockDb;

  beforeEach(() => {
    mockDb = require('../../src/config/database.js');
    jest.clearAllMocks();
  });

  test('deve retornar health check', async () => {
    const response = await request(app).get('/health');
    
    expect(response.status).toBe(200);
    expect(response.body.status).toBe('OK');
    expect(response.body).toHaveProperty('timestamp');
  });

  test('deve criar uma tarefa', async () => {
    const mockResult = { insertId: 1 };
    mockDb.execute.mockResolvedValue([mockResult]);

    const response = await request(app)
      .post('/tarefas')
      .send({
        titulo: 'Tarefa de teste',
        descricao: 'Descrição da tarefa',
        concluida: false
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Tarefa criada com sucesso');
    expect(response.body.data).toHaveProperty('id', 1);
  });

  test('não deve criar tarefa sem título', async () => {
    const response = await request(app)
      .post('/tarefas')
      .send({
        descricao: 'Sem título'
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Título é obrigatório');
  });

  test('deve listar tarefas vazias', async () => {
    mockDb.execute.mockResolvedValue([[]]);

    const response = await request(app).get('/tarefas');
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Tarefas listadas com sucesso');
    expect(response.body.data).toEqual([]);
  });

  test('deve retornar 404 para tarefa não encontrada', async () => {
    mockDb.execute.mockResolvedValue([[]]);

    const response = await request(app).get('/tarefas/999');
    
    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Tarefa não encontrada');
  });

  test('deve atualizar uma tarefa', async () => {
    // Mock para verificar se tarefa existe
    mockDb.execute.mockResolvedValueOnce([[{ id: 1 }]]); // existe()
    mockDb.execute.mockResolvedValueOnce([{}]); // atualizar()

    const response = await request(app)
      .put('/tarefas/1')
      .send({
        titulo: 'Título atualizado',
        concluida: true
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Tarefa atualizada com sucesso');
  });

  test('deve excluir uma tarefa', async () => {
    // Mock para verificar se tarefa existe
    mockDb.execute.mockResolvedValueOnce([[{ id: 1 }]]); // existe()
    mockDb.execute.mockResolvedValueOnce([{}]); // excluir()

    const response = await request(app).delete('/tarefas/1');
    
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe('Tarefa excluída com sucesso');
  });
});