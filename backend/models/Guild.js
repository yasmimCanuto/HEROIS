const pool = require('../config/database');

const Guild = {
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM guildas ORDER BY nome');
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM guildas WHERE id = ?', [id]);
    return rows[0] || null;
  }
};

module.exports = Guild;