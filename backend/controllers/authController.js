const authService = require('../services/authService');

const AuthController = {
  async register(req, res, next) {
    try {
      const usuario = await authService.register(req.body);
      res.status(201).json({ message: 'Conta criada com sucesso', usuario });
    } catch (err) { next(err); }
  },

  async login(req, res, next) {
    try {
      const data = await authService.login(req.body);
      res.json(data);
    } catch (err) { next(err); }
  }
};

module.exports = AuthController;