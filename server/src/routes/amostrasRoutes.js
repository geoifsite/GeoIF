const router = require('express').Router();
const c = require('../controllers/amostrasController');
const wrap = require('../middlewares/asyncHandler');
const { exigirAutorizacao } = require('../middlewares/authMiddleware');
const { validarCorpoAmostra, validarId } = require('../middlewares/validationMiddleware');
const { limiteEscrita } = require('../middlewares/rateLimiters');

// Leitura pública
router.get('/', wrap(c.listar));
router.get('/familias', wrap(c.familias));
router.get('/estatisticas', wrap(c.estatisticas));
router.get('/:id', validarId, wrap(c.buscar));

// Escrita protegida por token
router.post('/', limiteEscrita, exigirAutorizacao, validarCorpoAmostra, wrap(c.criar));
router.put('/:id', limiteEscrita, exigirAutorizacao, validarId, validarCorpoAmostra, wrap(c.atualizar));

module.exports = router;
