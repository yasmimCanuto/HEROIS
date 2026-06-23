const pool = require('../config/database');

const User = {
  async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    return rows[0] || null;
  },

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, nome, email, created_at FROM usuarios WHERE id = ?', [id]
    );
    return rows[0] || null;
  },

  async findByIdWithPassword(id) {
    const [rows] = await pool.query('SELECT * FROM usuarios WHERE id = ?', [id]);
    return rows[0] || null;
  },

  async create({ nome, email, senha_hash }) {
    const [result] = await pool.query(
      'INSERT INTO usuarios (nome, email, senha_hash) VALUES (?, ?, ?)',
      [nome, email, senha_hash]
    );
    return result.insertId;
  },

  async updateProfile(id, { nome, email }) {
    await pool.query(
      'UPDATE usuarios SET nome = ?, email = ? WHERE id = ?',
      [nome, email, id]
    );
  },

  async updatePassword(id, senha_hash) {
    await pool.query('UPDATE usuarios SET senha_hash = ? WHERE id = ?', [senha_hash, id]);
  }
};

module.exports = User;