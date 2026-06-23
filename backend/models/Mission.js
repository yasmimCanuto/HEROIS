const pool = require('../config/database');

const Mission = {
  async findByHeroId(heroi_id) {
    const [rows] = await pool.query(
      'SELECT id, descricao, status, recompensa_ouro, heroi_id, created_at FROM missoes WHERE heroi_id = ? ORDER BY created_at DESC',
      [heroi_id]
    );
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT id, descricao, status, recompensa_ouro, heroi_id, created_at FROM missoes WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  async create({ descricao, status, recompensa_ouro, heroi_id }) {
    const [result] = await pool.query(
      'INSERT INTO missoes (descricao, status, recompensa_ouro, heroi_id) VALUES (?, ?, ?, ?)',
      [descricao, status, recompensa_ouro, heroi_id]
    );
    return result.insertId;
  },

  async updateStatus(id, status) {
    await pool.query('UPDATE missoes SET status = ? WHERE id = ?', [status, id]);
  }
};

module.exports = Mission;