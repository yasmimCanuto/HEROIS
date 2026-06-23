require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes    = require('./routes/authRoutes');
const heroRoutes    = require('./routes/heroRoutes');
const guildRoutes   = require('./routes/guildRoutes');
const missionRoutes = require('./routes/missionRoutes');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth',     authRoutes);
app.use('/api/herois',   heroRoutes);
app.use('/api/guildas',  guildRoutes);
app.use('/api/missoes',  missionRoutes);
app.use('/api/profile',  profileRoutes);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  const message = err.message || 'Erro interno do servidor';
  res.status(status).json({ error: message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));