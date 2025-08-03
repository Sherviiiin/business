const { DataTypes } = require('sequelize');
const sequelize = require('./db.js');

const BusinessCategory = sequelize.define('business_category', {
    business_category_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    business_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'business',
            key: 'business_id'
        }
    },
    category_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'category',
            key: 'category_id'
        },
        onDelete: 'CASCADE'
    }
}, {
    tableName: 'business_category',
    timestamps: false,
});

module.exports = BusinessCategory;

