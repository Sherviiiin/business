// src/3adapters/repositories/MessageRepository.js
class MessageRepository {
    constructor(BusinessStats) {
        this.BusinessStats = BusinessStats;
    }

    // count_comments
    async increaseCommentCount(businessId){
        return await this.BusinessStats.increment('count_comments', {
            by: 1,
            where: { business_id: businessId }
        });
    }
    async decreaseCommentCount(businessId){
        return await this.BusinessStats.decrement('count_comments', {
            by: 1,
            where: { business_id: businessId }
        });
    }

    // count_view
    async increaseViewCount(businessId){
        return await this.BusinessStats.increment('count_view', {
            by: 1,
            where: { business_id: businessId }
        });
    }

    // count_save
    async increaseSaveCount(businessId){
        return await this.BusinessStats.increment('count_save', {
            by: 1,
            where: { business_id: businessId }
        });
    }
    async decreaseSaveCount(businessId){
        return await this.BusinessStats.decrement('count_save', {
            by: 1,
            where: { business_id: businessId }
        });
    }

    // count_all_rates
    //async increaseRateCount(businessId){
    //    return await this.BusinessStats.increment('count_all_rates', {
    //        by: 1,
    //        where: { business_id: businessId }
    //    });
    //}
    //async decreaseRateCount(businessId){
    //    return await this.BusinessStats.decrement('count_all_rates', {
    //        by: 1,
    //        where: { business_id: businessId }
    //    });
    //}

    // count_rate_NUMBER 1-5
    async increaseRateTypeCount(businessId, type){
        return await this.BusinessStats.increment(`count_rate_${type}`, {
            by: 1,
            where: { business_id: businessId }
        });
    }
    async decreaseRateTypeCount(businessId, type){
        return await this.BusinessStats.decrement(`count_rate_${type}`, {
            by: 1,
            where: { business_id: businessId }
        });
    }

    // دریافت avg_rate و count_all_rates
    async rateUpdates(businessId){
        return await this.BusinessStats.findOne({
            attributes: ['business_id', 'avg_rate', 'count_all_rates'],
            where: { business_id: businessId }
        });
    }

    
}

module.exports = MessageRepository;
