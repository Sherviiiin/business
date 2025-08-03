const { DataTypes } = require('sequelize');
const sequelize = require('./db.js');
const moment = require('moment');

const View = sequelize.define('view', {
    view_id: { 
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
    tableName: 'view',
    timestamps: false
});

module.exports = View;
