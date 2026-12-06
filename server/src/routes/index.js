const router = require('express').Router();
const pool = require('../config/database');
const amostrasRoutes = require('./amostrasRoutes');
const authRoutes = require('./authRoutes');

router.get('/saude', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', banco: 'conectado' });
  } catch {
    res.status(503).json({ status: 'erro', banco: 'indisponível' });
  }
});

router.use('/auth', authRoutes);
router.use('/amostras', amostrasRoutes);

module.exports = router;
