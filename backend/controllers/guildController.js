const guildService = require('../services/guildService');

const GuildController = {
  async index(req, res, next) {
    try {
      const guildas = await guildService.listAll();
      res.json(guildas);
    } catch (err) { next(err); }
  }
};

module.exports = GuildController;