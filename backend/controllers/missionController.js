const missionService = require('../services/missionService');

const MissionController = {
  async indexByHero(req, res, next) {
    try {
      const missoes = await missionService.listByHeroId(Number(req.params.heroiId), req.usuario.id);
      res.json(missoes);
    } catch (err) { next(err); }
  },

  async store(req, res, next) {
    try {
      const missao = await missionService.create(req.body, req.usuario.id);
      res.status(201).json(missao);
    } catch (err) { next(err); }
  },

  async updateStatus(req, res, next) {
    try {
      const missao = await missionService.updateStatus(
        Number(req.params.id), req.body.status, req.usuario.id
      );
      res.json(missao);
    } catch (err) { next(err); }
  }
};

module.exports = MissionController;