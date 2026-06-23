const profileService = require('../services/profileService');

const ProfileController = {
  async show(req, res, next) {
    try {
      const profile = await profileService.getProfile(req.usuario.id);
      res.json(profile);
    } catch (err) { next(err); }
  },

  async update(req, res, next) {
    try {
      const profile = await profileService.updateProfile(req.usuario.id, req.body);
      res.json(profile);
    } catch (err) { next(err); }
  },

  async updatePassword(req, res, next) {
    try {
      await profileService.updatePassword(req.usuario.id, req.body);
      res.json({ message: 'Senha atualizada com sucesso' });
    } catch (err) { next(err); }
  }
};

module.exports = ProfileController;