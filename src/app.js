import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import config from './config/envConfig.js';
import tarefasRoutes from './routes/tarefasRoutes.js';
import errorHandler from './middlewares/errorHandler.js';
import notFound from './middlewares/notFound.js';
import logger from './utils/logger.js';
import { testConnection } from './config/database.js';

const app = express();

// Middlewares de segurança
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  message: {
    success: false,
    message: 'Muitas requisições, tente novamente mais tarde'
  }
});
app.use(limiter);

// Middlewares
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.originalUrl}`);
  next();
});

// Rotas
app.use('/tarefas', tarefasRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

// Iniciar servidor apenas se não estiver em ambiente de teste
if (process.env.NODE_ENV !== 'test') {
  // Testar conexão com o banco antes de iniciar
  testConnection().then(isConnected => {
    if (isConnected) {
      app.listen(config.port, () => {
        logger.info(`🚀 Servidor rodando na porta ${config.port}`);
        logger.info(`📊 Ambiente: ${config.env}`);
      });
    } else {
      logger.error('❌ Não foi possível conectar ao banco de dados. Encerrando aplicação.');
      process.exit(1);
    }
  }).catch(error => {
    logger.error('❌ Erro ao testar conexão com o banco:', error.message);
    process.exit(1);
  });
}

// Export para testes
export default app;