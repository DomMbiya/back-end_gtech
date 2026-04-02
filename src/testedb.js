require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      },
      connectTimeout: 5000
    },
    logging: console.log
  }
);

console.log('Tentando conectar com:');
console.log('Host:', process.env.DB_HOST);
console.log('Port:', process.env.DB_PORT);
console.log('User:', process.env.DB_USER);
console.log('DB:', process.env.DB_NAME);

sequelize.authenticate()
  .then(() => console.log('✅ Conexão bem sucedida!'))
  .catch(err => console.error('❌ Erro:', err.message));