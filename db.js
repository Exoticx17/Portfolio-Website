const { Pool } = require('pg');

// Initalize PSQL
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'jsportfolio',
  password: 'cc1ss7abcX',
  port: 5432,
});
module.exports = pool;