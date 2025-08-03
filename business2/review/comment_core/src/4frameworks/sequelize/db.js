const {Sequelize} = require('sequelize')
const dotenv = require('dotenv')

dotenv.config()
//const PORT = process.env.PORT || PORT2;

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: process.env.DB_DIALECT,
    dialectOptions: {
        charset: 'utf8',
    },
    define: {
        charset: 'utf8',
        collate: 'utf8_general_ci',
    },
    
});


module.exports = sequelize;
