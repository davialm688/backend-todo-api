import db from './src/config/database.js';

async function testConnection() {
  try {
    console.log('🧪 Testando conexão com o banco...');
    
    // Testar consulta simples
    const [rows] = await db.execute('SELECT COUNT(*) as total FROM tarefas');
    console.log('✅ Conexão bem-sucedida! Total de tarefas:', rows[0].total);
    
    // Listar tarefas existentes
    const [tarefas] = await db.execute('SELECT * FROM tarefas');
    console.log('📋 Tarefas no banco:', tarefas);
    
  } catch (error) {
    console.error('❌ Erro na conexão:', error.message);
  } finally {
    await db.end();
    process.exit(0);
  }
}

testConnection();