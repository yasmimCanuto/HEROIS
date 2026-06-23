const Mission = require('../models/Mission');
const Hero = require('../models/Hero');

const MissionService = {
  async listByHeroId(heroi_id, usuario_id) {
    const hero = await Hero.findById(heroi_id);
    if (!hero || hero.usuario_id !== usuario_id) {
      const e = new Error('Acesso negado'); e.status = 403; throw e;
    }
    return Mission.findByHeroId(heroi_id);
  },

  async create(data, usuario_id) {
    const hero = await Hero.findById(data.heroi_id);
    if (!hero || hero.usuario_id !== usuario_id) {
      const e = new Error('Acesso negado'); e.status = 403; throw e;
    }
    const id = await Mission.create(data);
    return Mission.findById(id);
  },

  async updateStatus(id, status, usuario_id) {
    const mission = await Mission.findById(id);
    if (!mission) { const e = new Error('Missão não encontrada'); e.status = 404; throw e; }
    const hero = await Hero.findById(mission.heroi_id);
    if (!hero || hero.usuario_id !== usuario_id) {
      const e = new Error('Acesso negado'); e.status = 403; throw e;
    }
    await Mission.updateStatus(id, status);
    return Mission.findById(id);
  }
};

module.exports = MissionService;