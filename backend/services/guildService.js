const Guild = require('../models/Guild');

const GuildService = {
  async listAll() {
    return Guild.findAll();
  }
};

module.exports = GuildService;