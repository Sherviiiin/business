const { DataTypes } = require('sequelize');
const sequelize = require('./db.js');

const City = sequelize.define('city', {
    city_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true },
    city_name: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
}, {
    tableName: 'city',
    timestamps: false,
});

module.exports = City;
