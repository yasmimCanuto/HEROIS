const heroService = require('../services/heroService');

const HeroController = {
  async index(req, res, next) {
    try {
      const herois = await heroService.listByUser(req.usuario.id);
      res.json(herois);
    } catch (err) { next(err); }
  },

  async show(req, res, next) {
    try {
      const heroi = await heroService.getById(Number(req.params.id), req.usuario.id);
      res.json(heroi);
    } catch (err) { next(err); }
  },

  async store(req, res, next) {
    try {
      const id = await heroService.create({ ...req.body, usuario_id: req.usuario.id });
      const heroi = await heroService.getById(id, req.usuario.id);
      res.status(201).json(heroi);
    } catch (err) { next(err); }
  },

  async update(req, res, next) {
    try {
      const heroi = await heroService.update(Number(req.params.id), req.body, req.usuario.id);
      res.json(heroi);
    } catch (err) { next(err); }
  },

  async destroy(req, res, next) {
    try {
      await heroService.remove(Number(req.params.id), req.usuario.id);
      res.json({ message: 'Herói dispensado com sucesso' });
    } catch (err) { next(err); }
  },

  async metrics(req, res, next) {
    try {
      const metrics = await heroService.getMetrics(req.usuario.id);
      res.json(metrics);
    } catch (err) { next(err); }
  }
};

module.exports = HeroController;