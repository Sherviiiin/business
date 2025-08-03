const { DataTypes } = require('sequelize');
const sequelize = require('./db.js');
const moment = require('moment');

const Comment = sequelize.define('comment', {
    comment_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    business_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    comment_by_roll: {
        type: DataTypes.STRING(10),
        allowNull: false
    },
    commenter_id: { 
        type: DataTypes.INTEGER, 
        allowNull: false 
    },
    commenter_name: {                
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: 'User',
    },
    reply_on_roll: { 
        type: DataTypes.STRING(10), 
        allowNull: true 
    },
    reply_on_id: { 
        type: DataTypes.INTEGER, 
        allowNull: true 
    },
    comment_date: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
        set(value) {
            this.setDataValue('comment_date', moment(value).format('YYYY-MM-DD HH:mm:ss'));
        }
    },
    comment_text: {
        type: DataTypes.TEXT,
        allowNull: false 
    },
      media_id: {                     // <------ این خط جدید
        type: DataTypes.STRING(100),
        allowNull: true
    }
}, {
    tableName: 'comment',
    timestamps: false
});

module.exports = Comment;
