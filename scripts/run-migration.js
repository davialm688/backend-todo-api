import mysql from 'mysql2';
import config from '../src/config/envConfig.js';

async function runMigration() {
  const connection = mysql.createConnection({
    host: config.db.host,
    user: config.db.user,
    password: config.db.password,
    database: config.db.database,
    port: config.db.port
  });

  connection.connect((error) => {
    if (error) {
      console.error('❌ Erro ao conectar:', error.message);
      process.exit(1);
    }

    console.log('✅ Conectado ao MySQL com sucesso');

    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS tarefas (
        id INT AUTO_INCREMENT PRIMARY KEY,
        titulo VARCHAR(255) NOT NULL,
        descricao TEXT,
        concluida BOOLEAN DEFAULT FALSE,
        data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

    connection.query(createTableSQL, (error, results) => {
      if (error) {
        console.error('❌ Erro na migration:', error.message);
        process.exit(1);
      }
      
      console.log('✅ Migration executada com sucesso');
      connection.end();
      process.exit(0);
    });
  });
}

runMigration();