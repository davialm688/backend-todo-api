import express from 'express';
import {
  criarTarefa,
  listarTarefas,
  buscarTarefa,
  atualizarTarefa,
  excluirTarefa
} from '../controllers/tarefaController.js';

const router = express.Router();

router.post('/', criarTarefa);
router.get('/', listarTarefas);
router.get('/:id', buscarTarefa);
router.put('/:id', atualizarTarefa);
router.delete('/:id', excluirTarefa);

export default router;