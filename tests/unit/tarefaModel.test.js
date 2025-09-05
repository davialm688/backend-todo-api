// Mock do banco de dados antes de importar
jest.mock('../../src/config/database.js', () => ({
  execute: jest.fn(),
  testConnection: jest.fn().mockResolvedValue(true)
}));

import Tarefa from '../../src/models/Tarefa.js';

describe('Model Tarefa - Unit Tests', () => {
  let mockDb;

  beforeEach(() => {
    mockDb = require('../../src/config/database.js');
    jest.clearAllMocks();
  });

  describe('criar()', () => {
    test('deve criar uma tarefa com sucesso', async () => {
      const mockResult = { insertId: 1 };
      mockDb.execute.mockResolvedValue([mockResult]);

      const tarefaData = {
        titulo: 'Teste Unitário',
        descricao: 'Descrição do teste',
        concluida: false
      };

      const result = await Tarefa.criar(tarefaData);

      expect(mockDb.execute).toHaveBeenCalledWith(
        'INSERT INTO tarefas (titulo, descricao, concluida) VALUES (?, ?, ?)',
        ['Teste Unitário', 'Descrição do teste', false]
      );
      expect(result).toEqual({
        id: 1,
        titulo: 'Teste Unitário',
        descricao: 'Descrição do teste',
        concluida: false
      });
    });

    test('deve criar tarefa com descrição null se não for fornecida', async () => {
      const mockResult = { insertId: 2 };
      mockDb.execute.mockResolvedValue([mockResult]);

      const tarefaData = {
        titulo: 'Tarefa sem descrição',
        concluida: true
      };

      const result = await Tarefa.criar(tarefaData);

      expect(mockDb.execute).toHaveBeenCalledWith(
        'INSERT INTO tarefas (titulo, descricao, concluida) VALUES (?, ?, ?)',
        ['Tarefa sem descrição', null, true]
      );
    });
  });

  describe('listarTodas()', () => {
    test('deve listar todas as tarefas sem filtros', async () => {
      const mockRows = [
        { id: 1, titulo: 'Tarefa 1', concluida: false },
        { id: 2, titulo: 'Tarefa 2', concluida: true }
      ];
      mockDb.execute.mockResolvedValue([mockRows]);

      const result = await Tarefa.listarTodas();

      expect(mockDb.execute).toHaveBeenCalledWith(
        'SELECT * FROM tarefas WHERE 1=1 ORDER BY data_criacao DESC',
        []
      );
      expect(result).toEqual(mockRows);
    });

    test('deve filtrar tarefas por status concluída', async () => {
      const mockRows = [{ id: 2, titulo: 'Tarefa 2', concluida: true }];
      mockDb.execute.mockResolvedValue([mockRows]);

      const result = await Tarefa.listarTodas({ concluida: true });

      expect(mockDb.execute).toHaveBeenCalledWith(
        'SELECT * FROM tarefas WHERE 1=1 AND concluida = ? ORDER BY data_criacao DESC',
        [true]
      );
      expect(result).toEqual(mockRows);
    });
  });

  describe('buscarPorId()', () => {
    test('deve buscar tarefa por ID', async () => {
      const mockRow = { id: 1, titulo: 'Tarefa específica', concluida: false };
      mockDb.execute.mockResolvedValue([[mockRow]]);

      const result = await Tarefa.buscarPorId(1);

      expect(mockDb.execute).toHaveBeenCalledWith(
        'SELECT * FROM tarefas WHERE id = ?',
        [1]
      );
      expect(result).toEqual(mockRow);
    });

    test('deve retornar undefined se tarefa não existir', async () => {
      mockDb.execute.mockResolvedValue([[]]);

      const result = await Tarefa.buscarPorId(999);

      expect(result).toBeUndefined();
    });
  });

  describe('atualizar()', () => {
    test('deve atualizar todos os campos da tarefa', async () => {
      mockDb.execute.mockResolvedValue([{}]);

      await Tarefa.atualizar(1, {
        titulo: 'Novo título',
        descricao: 'Nova descrição',
        concluida: true
      });

      expect(mockDb.execute).toHaveBeenCalledWith(
        'UPDATE tarefas SET titulo = ?, descricao = ?, concluida = ? WHERE id = ?',
        ['Novo título', 'Nova descrição', true, 1]
      );
    });

    test('deve atualizar apenas campos específicos', async () => {
      mockDb.execute.mockResolvedValue([{}]);

      await Tarefa.atualizar(1, {
        concluida: true
      });

      expect(mockDb.execute).toHaveBeenCalledWith(
        'UPDATE tarefas SET concluida = ? WHERE id = ?',
        [true, 1]
      );
    });

    test('deve lançar erro se nenhum campo for fornecido', async () => {
      await expect(Tarefa.atualizar(1, {}))
        .rejects
        .toThrow('Nenhum campo para atualizar');
    });
  });

  describe('excluir()', () => {
    test('deve excluir uma tarefa', async () => {
      mockDb.execute.mockResolvedValue([{}]);

      await Tarefa.excluir(1);

      expect(mockDb.execute).toHaveBeenCalledWith(
        'DELETE FROM tarefas WHERE id = ?',
        [1]
      );
    });
  });

  describe('existe()', () => {
    test('deve retornar true se tarefa existir', async () => {
      mockDb.execute.mockResolvedValue([[{ id: 1 }]]);

      const result = await Tarefa.existe(1);

      expect(result).toBe(true);
    });

    test('deve retornar false se tarefa não existir', async () => {
      mockDb.execute.mockResolvedValue([[]]);

      const result = await Tarefa.existe(999);

      expect(result).toBe(false);
    });
  });
});