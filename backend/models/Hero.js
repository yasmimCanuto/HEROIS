const pool = require('../config/database');

const Hero = {
  async findAllByUser(usuario_id) {
    const [rows] = await pool.query(`
      SELECT h.id, h.nome, h.classe, h.poder, h.avatar_url,
             h.guilda_id, h.usuario_id, h.created_at,
             g.nome  AS guilda_nome,
             u.nome  AS recrutador_nome
      FROM herois h
      INNER JOIN guildas   g ON h.guilda_id  = g.id
      INNER JOIN usuarios  u ON h.usuario_id = u.id
      WHERE h.usuario_id = ?
      ORDER BY h.created_at DESC
    `, [usuario_id]);
    return rows;
  },

  async findById(id) {
    const [rows] = await pool.query(`
      SELECT h.id, h.nome, h.classe, h.poder, h.avatar_url,
             h.guilda_id, h.usuario_id, h.created_at,
             g.nome  AS guilda_nome,
             u.nome  AS recrutador_nome
      FROM herois h
      INNER JOIN guildas   g ON h.guilda_id  = g.id
      INNER JOIN usuarios  u ON h.usuario_id = u.id
      WHERE h.id = ?
    `, [id]);
    return rows[0] || null;
  },

  async create({ nome, classe, poder, avatar_url, guilda_id, usuario_id }) {
    const [result] = await pool.query(
      'INSERT INTO herois (nome, classe, poder, avatar_url, guilda_id, usuario_id) VALUES (?,?,?,?,?,?)',
      [nome, classe, poder, avatar_url, guilda_id, usuario_id]
    );
    return result.insertId;
  },

  async update(id, { nome, classe, poder }) {
    await pool.query(
      'UPDATE herois SET nome = ?, classe = ?, poder = ? WHERE id = ?',
      [nome, classe, poder, id]
    );
  },

  async remove(id) {
    await pool.query('DELETE FROM herois WHERE id = ?', [id]);
  },

  async getMetrics(usuario_id) {
    const [countRows] = await pool.query(
      'SELECT COUNT(*) AS total FROM herois WHERE usuario_id = ?', [usuario_id]
    );
    const [avgRows] = await pool.query(
      'SELECT COALESCE(ROUND(AVG(poder), 1), 0) AS media FROM herois WHERE usuario_id = ?',
      [usuario_id]
    );
    const [guildRows] = await pool.query(`
      SELECT g.nome AS guilda_nome, SUM(h.poder) AS poder_total
      FROM herois h
      INNER JOIN guildas g ON h.guilda_id = g.id
      WHERE h.usuario_id = ?
      GROUP BY g.id, g.nome
      ORDER BY poder_total DESC
      LIMIT 1
    `, [usuario_id]);

    return {
      total_herois: countRows[0].total,
      media_poder: Number(avgRows[0].media),
      guilda_mais_forte: guildRows[0] || null
    };
  }
};

module.exports = Hero;