const { port, isProduction } = require('./config/env');
const app = require('./app');
const pool = require('./config/database');

const server = app.listen(port, () => {
  console.log(`GeoIF API em http://localhost:${port} (${isProduction ? 'produção' : 'desenvolvimento'})`);
});

const encerrar = () => server.close(() => pool.end().then(() => process.exit(0)));
process.on('SIGTERM', encerrar);
process.on('SIGINT', encerrar);
