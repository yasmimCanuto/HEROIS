module.exports = function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = result.error.errors.map(e => ({
        campo: e.path.join('.'),
        mensagem: e.message
      }));
      return res.status(400).json({ errors });
    }
    req.body = result.data;
    next();
  };
};