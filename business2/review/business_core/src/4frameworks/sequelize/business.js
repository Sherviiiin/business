const { DataTypes } = require('sequelize');
const sequelize = require('./db.js');

const Business = sequelize.define('business', {
    business_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    city_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'city',
            key: 'city_id'
        }
    },
    image_id: {
  type: DataTypes.STRING(60),  // بستگی به مقدار mongo_id
  allowNull: true,
},
    business_name: DataTypes.STRING(100),
    business_owner: DataTypes.STRING(100),
    business_address: DataTypes.STRING(255),
    descriptions: DataTypes.STRING(1000),
    business_phone_contact: DataTypes.STRING(11),
    business_instagram: DataTypes.STRING(50),
    business_x: DataTypes.STRING(50),
}, {
    tableName: 'business',
    timestamps: false,
});

module.exports = Business;
