const validateBody = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details.map((d) => d.message).join(', '),
      code: 'VALIDATION_ERROR',
    });
  }
  req.body = value;
  next();
};

module.exports = validateBody;
