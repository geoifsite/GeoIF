const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { corsOrigins, trustProxy } = require('./config/env');
const routes = require('./routes');
const { limiteGeral } = require('./middlewares/rateLimiters');
const { naoEncontrado, tratarErros } = require('./middlewares/errorMiddleware');

const app = express();

if (trustProxy) app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin(origem, callback) {
      // Sem cabeçalho Origin (curl, health checks): permitido. Com Origin: só lista branca.
      if (!origem || corsOrigins.includes(origem)) return callback(null, true);
      return callback(new Error('Origem não permitida pelo CORS'));
    },
    methods: ['GET', 'POST', 'PUT'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    maxAge: 600,
  }),
);
app.use(express.json({ limit: '50kb' }));
app.use('/api', limiteGeral, routes);

app.use(naoEncontrado);
app.use(tratarErros);

module.exports = app;
