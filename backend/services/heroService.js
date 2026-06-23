const Hero = require('../models/Hero');

const HeroService = {
  async listByUser(usuario_id) {
    return Hero.findAllByUser(usuario_id);
  },

  async getById(id, usuario_id) {
    const hero = await Hero.findById(id);
    if (!hero) { const e = new Error('Herói não encontrado'); e.status = 404; throw e; }
    if (hero.usuario_id !== usuario_id) { const e = new Error('Acesso negado'); e.status = 403; throw e; }
    return hero;
  },

  async create(data) {
    return Hero.create(data);
  },

  async update(id, data, usuario_id) {
    const hero = await Hero.findById(id);
    if (!hero) { const e = new Error('Herói não encontrado'); e.status = 404; throw e; }
    if (hero.usuario_id !== usuario_id) { const e = new Error('Acesso negado'); e.status = 403; throw e; }
    await Hero.update(id, data);
    return Hero.findById(id);
  },

  async remove(id, usuario_id) {
    const hero = await Hero.findById(id);
    if (!hero) { const e = new Error('Herói não encontrado'); e.status = 404; throw e; }
    if (hero.usuario_id !== usuario_id) { const e = new Error('Acesso negado'); e.status = 403; throw e; }
    await Hero.remove(id);
  },

  async getMetrics(usuario_id) {
    return Hero.getMetrics(usuario_id);
  }
};

module.exports = HeroService;