const { DataTypes } = require('sequelize');
const sequelize = require('./db.js');
const moment = require('moment');

const Rate = sequelize.define('rate', {
    rate_id: { 
        type: DataTypes.INTEGER, 
        primaryKey: true, 
        autoIncrement: true 
    },
user_id: {
  type: DataTypes.UUID,
  allowNull: false,
},

    business_id: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    },
    rate: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isIn: [[1, 2, 3, 4, 5]]  // فقط یکی از این مقادیر پذیرفته میشه
        }
    },
    rate_date: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
        set(value) {
            this.setDataValue('rate_date', moment(value).format('YYYY-MM-DD HH:mm:ss'));
        }
    }
}, {
    tableName: 'rate',
    timestamps: false
});

module.exports = Rate;
