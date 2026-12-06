const router = require('express').Router();
const wrap = require('../middlewares/asyncHandler');
const { autorizar } = require('../controllers/authController');
const { limiteAutorizacao } = require('../middlewares/rateLimiters');

router.post('/autorizar', limiteAutorizacao, wrap(autorizar));

module.exports = router;
