import Joi from 'joi';

export const validarCriarTarefa = (req, res, next) => {
  const schema = Joi.object({
    titulo: Joi.string().min(1).max(255).required(),
    descricao: Joi.string().max(1000).optional().allow('', null),
    concluida: Joi.boolean().optional()
  });

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message
    });
  }

  next();
};

export const validarAtualizarTarefa = (req, res, next) => {
  const schema = Joi.object({
    titulo: Joi.string().min(1).max(255).optional(),
    descricao: Joi.string().max(1000).optional().allow('', null),
    concluida: Joi.boolean().optional()
  }).min(1);

  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message
    });
  }

  next();
};