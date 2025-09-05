import db from '../../config/database.js';

export const up = async () => {
  try {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS tarefas (
        id INT AUTO_INCREMENT PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        descricao TEXT,
        concluida BOOLEAN DEFAULT FALSE,
        data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Tabela tarefas criada com sucesso');
  } catch (error) {
    console.error('❌ Erro ao criar tabela:', error);
    throw error;
  }
};

export const down = async () => {
  try {
    await db.execute('DROP TABLE IF EXISTS tarefas');
    console.log('✅ Tabela tarefas removida com sucesso');
  } catch (error) {
    console.error('❌ Erro ao remover tabela:', error);
    throw error;
  }
};