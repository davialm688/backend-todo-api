import mysql from 'mysql2';
import config from '../src/config/envConfig.js';

async function initDatabase() {
  // Criar conexão sem pool para comandos administrativos
  const connection = mysql.createConnection({
    host: config.db.host,
    user: config.db.user,
    password: config.db.password,
    port: config.db.port,
    multipleStatements: true // Permitir múltiplos comandos SQL
  });

  try {
    // Conectar usando callback tradicional
    connection.connect((error) => {
      if (error) {
        console.error('❌ Erro ao conectar:', error.message);
        process.exit(1);
      }
      
      console.log('✅ Conectado ao MySQL com sucesso');

      // Executar todos os comandos de uma vez
      const sqlCommands = `
        CREATE DATABASE IF NOT EXISTS ${config.db.database};
        CREATE TABLE IF NOT EXISTS ${config.db.database}.tarefas (
          id INT AUTO_INCREMENT PRIMARY KEY,
          titulo VARCHAR(255) NOT NULL,
          descricao TEXT,
          concluida BOOLEAN DEFAULT FALSE,
          data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        );
      `;

      connection.query(sqlCommands, (error, results) => {
        if (error) {
          console.error('❌ Erro ao executar comandos:', error.message);
          process.exit(1);
        }
        
        console.log('✅ Database criada com sucesso');
        console.log('✅ Tabela tarefas criada com sucesso');
        console.log('✅ Database inicializada com sucesso');
        
        connection.end();
        process.exit(0);
      });
    });

  } catch (error) {
    console.error('❌ Erro geral:', error.message);
    process.exit(1);
  }
}

initDatabase();