const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const AuthService = {
  async register({ nome, email, senha }) {
    const existing = await User.findByEmail(email);
    if (existing) {
      const err = new Error('Email já cadastrado');
      err.status = 400;
      throw err;
    }

    const senha_hash = await bcrypt.hash(senha, 10);
    const id = await User.create({ nome, email, senha_hash });
    return { id, nome, email };
  },

  async login({ email, senha }) {
    const user = await User.findByEmail(email);
    if (!user) {
      const err = new Error('Email ou senha inválidos');
      err.status = 401;
      throw err;
    }

    const valid = await bcrypt.compare(senha, user.senha_hash);
    if (!valid) {
      const err = new Error('Email ou senha inválidos');
      err.status = 401;
      throw err;
    }

    const token = jwt.sign(
      { id: user.id, nome: user.nome, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    return {
      token,
      usuario: { id: user.id, nome: user.nome, email: user.email }
    };
  }
};

module.exports = AuthService;