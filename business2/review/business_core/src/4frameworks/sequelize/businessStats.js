const { DataTypes } = require('sequelize');
const sequelize = require('./db.js');

const BusinessStats = sequelize.define('business_stats', {
    business_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: 'Business',
            key: 'business_id'
        }
    },
    count_view: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    count_comments: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    count_save: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },

    count_all_rates: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    avg_rate: {
        type: DataTypes.DECIMAL(2, 1),
        defaultValue: 0.0
    },
    
    count_rate_1: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    count_rate_2: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    count_rate_3: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    count_rate_4: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    count_rate_5: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
}, {
    tableName: 'business_stats',
    timestamps: false,
});

module.exports = BusinessStats;
