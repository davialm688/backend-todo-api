import db from '../config/database.js';

class Tarefa {
  static async criar(tarefa) {
    const [result] = await db.execute(
      'INSERT INTO tarefas (titulo, descricao, concluida) VALUES (?, ?, ?)',
      [tarefa.titulo, tarefa.descricao || null, tarefa.concluida || false]
    );
    return { id: result.insertId, ...tarefa };
  }

  static async listarTodas(filtros = {}) {
    let query = 'SELECT * FROM tarefas WHERE 1=1';
    const params = [];

    if (filtros.concluida !== undefined) {
      query += ' AND concluida = ?';
      params.push(filtros.concluida);
    }

    query += ' ORDER BY data_criacao DESC';

    const [rows] = await db.execute(query, params);
    return rows;
  }

  static async buscarPorId(id) {
    const [rows] = await db.execute('SELECT * FROM tarefas WHERE id = ?', [id]);
    return rows[0];
  }

  static async atualizar(id, tarefa) {
    const campos = [];
    const valores = [];

    if (tarefa.titulo !== undefined) {
      campos.push('titulo = ?');
      valores.push(tarefa.titulo);
    }

    if (tarefa.descricao !== undefined) {
      campos.push('descricao = ?');
      valores.push(tarefa.descricao);
    }

    if (tarefa.concluida !== undefined) {
      campos.push('concluida = ?');
      valores.push(tarefa.concluida);
    }

    if (campos.length === 0) {
      throw new Error('Nenhum campo para atualizar');
    }

    valores.push(id);

    const query = `UPDATE tarefas SET ${campos.join(', ')} WHERE id = ?`;
    await db.execute(query, valores);
  }

  static async excluir(id) {
    await db.execute('DELETE FROM tarefas WHERE id = ?', [id]);
  }

  static async existe(id) {
    const [rows] = await db.execute('SELECT id FROM tarefas WHERE id = ?', [id]);
    return rows.length > 0;
  }
}

export default Tarefa;