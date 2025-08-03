const { where } = require("sequelize");

// src/3adapters/repositories/CommonRepository.js
class CommonRepository {
    constructor(Comment, Rate,
        View, Save
    ) {
        this.Comment = Comment;
        this.Rate = Rate;
        this.View = View;
        this.Save = Save;
    }

    // ایجاد کامنت جدید
    async createComment(info) {
        return await this.Comment.create(info);
    }
    // ایجاد rate جدید
    async createRate(info) {
        return await this.Rate.create(info);
    }
    // ایجاد view جدید
    async createView(info) {
        return await this.View.create(info);
    }
    // ایجاد save جدید
    async createSave(info) {
        return await this.Save.create(info);
    }

// ----------------------------------------------------

    // پیدا کردن یک rate
    async getOneRate(business_id, user_id) {
        return await this.Rate.findOne({
            where: {business_id, user_id}
        });
    }
    // حذف کردن یک rate
    async deleteOneRate(info) {
        return await this.Rate.destroy({
            where: info
        });
    }
    // آپدیت کردن یک rate
    async updateOneRate(business_id, user_id, newRate) {
        return await this.Rate.update(
            { rate: newRate },
            { where: { business_id, user_id }}
        );
    }

    // پیدا کردن یک save
    async getOneSave(business_id, user_id) {
        return await this.Save.findOne({
            where: {business_id, user_id}
        });
    }
    // حذف کردن یک save
    async deleteOneSave(info) {
        return await this.Save.destroy({
            where: info
        });
    }

    // پیدا کردن یک view
    async getOneView(business_id, user_id) {
        return await this.View.findOne({
            where: {business_id, user_id}
        });
    }

// ----------------------------------------------------

    // کامنت های ثبت شده در یک بیزینس
    async getCommentsByBusinessID(business_id) {
        return await this.Comment.findAll({
            where: {business_id},
            order: [['comment_date', 'DESC']]
        });
    }
    // rate های ثبت شده در یک بیزینس
    async getRatesByBusinessID(business_id) {
        return await this.Rate.findAll({
            where: {business_id},
            order: [['rate_date', 'DESC']]
        });
    }

    // کامنت های ثبت شده توسط یک بیزینس
    async getOneBusinessComments(commenter_id) {
        return await this.Comment.findAll({
            where: {
                commenter_id: commenter_id,
                comment_by_roll: 'business'
            },
            order: [['comment_date', 'DESC']]
        });
    }
    // کامنت های ثبت شده توسط یک کاربر
    async getOneUserComments(commenter_id) {
        return await this.Comment.findAll({
            where: {
                commenter_id: commenter_id,
                comment_by_roll: 'user'
            },
            order: [['comment_date', 'DESC']]
        });
    }
    // rate های ثبت شده توسط یک کاربر
    async getOneUserRates(user_id) {
        return await this.Rate.findAll({
            where: {user_id}
        });
    }
    // view های ثبت شده توسط یک کاربر
    async getOneUserViews(user_id) {
        return await this.View.findAll({
            where: {user_id}
        });
    }
    // save های ثبت شده توسط یک کاربر
    async getOneUserSaves(user_id) {
        return await this.Save.findAll({
            where: {user_id}
        });
    }

// ----------------------------------------------------

    // پیدا کردن یک comment مشخص
    async getOneCommentByCommentID(comment_id) {
        return await this.Comment.findOne({
            where: {comment_id}
        });
    }
    // پاک کردن یک comment مشخص
    async deleteOneCommentByCommentID(comment_id) {
        return await this.Comment.destroy({
            where: {comment_id}
        });
    }
    
}

module.exports = CommonRepository;
