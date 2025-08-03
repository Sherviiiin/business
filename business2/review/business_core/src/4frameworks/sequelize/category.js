const { DataTypes } = require('sequelize');
const sequelize = require('./db.js');

const Category = sequelize.define('category', {
    category_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    category_name: {
        type: DataTypes.STRING(50),
        allowNull: false,
    },
}, {
    tableName: 'category',
    timestamps: false,
});

module.exports = Category;
