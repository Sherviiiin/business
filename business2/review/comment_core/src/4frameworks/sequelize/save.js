const { DataTypes } = require('sequelize');
const sequelize = require('./db.js');

const Save = sequelize.define('save', {
    save_id: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
    user_id: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    },
    business_id: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    }
}, {
    tableName: 'save',
    timestamps: false
});

module.exports = Save;
