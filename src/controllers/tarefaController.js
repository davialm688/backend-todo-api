import Tarefa from '../models/Tarefa.js';
import { successResponse, errorResponse } from '../utils/responses.js';

export const criarTarefa = async (req, res, next) => {
  try {
    const { titulo, descricao, concluida } = req.body;
    
    if (!titulo) {
      return res.status(400).json(errorResponse('Título é obrigatório'));
    }

    const novaTarefa = await Tarefa.criar({ titulo, descricao, concluida });
    res.status(201).json(successResponse('Tarefa criada com sucesso', novaTarefa));
  } catch (error) {
    next(error);
  }
};

export const listarTarefas = async (req, res, next) => {
  try {
    const { concluida } = req.query;
    const filtros = {};

    if (concluida !== undefined) {
      filtros.concluida = concluida === 'true';
    }

    const tarefas = await Tarefa.listarTodas(filtros);
    res.json(successResponse('Tarefas listadas com sucesso', tarefas));
  } catch (error) {
    next(error);
  }
};

export const buscarTarefa = async (req, res, next) => {
  try {
    const { id } = req.params;
    const tarefa = await Tarefa.buscarPorId(id);

    if (!tarefa) {
      return res.status(404).json(errorResponse('Tarefa não encontrada'));
    }

    res.json(successResponse('Tarefa encontrada', tarefa));
  } catch (error) {
    next(error);
  }
};

export const atualizarTarefa = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { titulo, descricao, concluida } = req.body;

    const tarefaExiste = await Tarefa.existe(id);
    if (!tarefaExiste) {
      return res.status(404).json(errorResponse('Tarefa não encontrada'));
    }

    await Tarefa.atualizar(id, { titulo, descricao, concluida });
    res.json(successResponse('Tarefa atualizada com sucesso'));
  } catch (error) {
    next(error);
  }
};

export const excluirTarefa = async (req, res, next) => {
  try {
    const { id } = req.params;

    const tarefaExiste = await Tarefa.existe(id);
    if (!tarefaExiste) {
      return res.status(404).json(errorResponse('Tarefa não encontrada'));
    }

    await Tarefa.excluir(id);
    res.json(successResponse('Tarefa excluída com sucesso'));
  } catch (error) {
    next(error);
  }
};