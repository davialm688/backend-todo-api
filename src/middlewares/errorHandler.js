import logger from '../utils/logger.js';

const errorHandler = (err, req, res, next) => {
  logger.error('Erro:', err);

  // Erro de validação do Joi
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Dados inválidos',
      errors: err.details
    });
  }

  // Erro do MySQL
  if (err.code === 'ER_NO_SUCH_TABLE' || err.code === 'ER_BAD_FIELD_ERROR') {
    return res.status(500).json({
      success: false,
      message: 'Erro no banco de dados'
    });
  }

  // Erro padrão
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Erro interno do servidor'
  });
};

export default errorHandler;