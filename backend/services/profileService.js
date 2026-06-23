const bcrypt = require('bcryptjs');
const User = require('../models/User');

const ProfileService = {
  async getProfile(id) {
    const user = await User.findById(id);
    if (!user) { const e = new Error('Usuário não encontrado'); e.status = 404; throw e; }
    return user;
  },

  async updateProfile(id, { nome, email }) {
    const existing = await User.findByEmail(email);
    if (existing && existing.id !== id) {
      const e = new Error('Email já está em uso'); e.status = 400; throw e;
    }
    await User.updateProfile(id, { nome, email });
    return User.findById(id);
  },

  async updatePassword(id, { senha_atual, nova_senha }) {
    const user = await User.findByIdWithPassword(id);
    if (!user) { const e = new Error('Usuário não encontrado'); e.status = 404; throw e; }

    const valid = await bcrypt.compare(senha_atual, user.senha_hash);
    if (!valid) { const e = new Error('Senha atual incorreta'); e.status = 400; throw e; }

    const senha_hash = await bcrypt.hash(nova_senha, 10);
    await User.updatePassword(id, senha_hash);
  }
};

module.exports = ProfileService;