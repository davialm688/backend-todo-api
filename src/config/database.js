import mysql from 'mysql2/promise';
import config from './envConfig.js';

const connection = mysql.createPool({
  host: config.db.host,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
  port: config.db.port,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Função para testar conexão (não executar automaticamente)
export const testConnection = async () => {
  try {
    const testConn = await connection.getConnection();
    console.log('✅ Conectado ao MySQL com sucesso');
    testConn.release();
    return true;
  } catch (error) {
    console.error('❌ Erro ao conectar com MySQL:', error.message);
    return false;
  }
};

// Testar conexão apenas se não estiver em ambiente de teste
if (process.env.NODE_ENV !== 'test') {
  testConnection().catch(error => {
    console.error('❌ Falha na conexão com o banco:', error.message);
  });
}

export default connection;