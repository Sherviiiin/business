// src/2usecases/common/GetOneBusinessPageInteractionsUseCase.js
class GetOneBusinessPageInteractionsUseCase {
    constructor(commonRepository, getOneBusinessIntractionsSchema) {
        this.commonRepository = commonRepository;
        this.getOneBusinessIntractionsSchema = getOneBusinessIntractionsSchema;
    }

    async execute(query) {
        const {error , value} = this.getOneBusinessIntractionsSchema.validate(query , {abortEarly: false})
        if (error){
            return {
                result: false,
                message:`Validation errors:\n ${error.details.map(err => err.message)}`
            };
        } else {
            try {
                //console.log(value.business_id)
                const businessComments = await this.commonRepository.getCommentsByBusinessID(value.business_id)

                const businessRates = await this.commonRepository.getRatesByBusinessID(value.business_id)

            
                //console.log(business)
                const formatted = {
                    business_comments: businessComments,
                    business_rates: businessRates
                };
                //console.log(formatted)
                return {
                    result: true,
                    message: formatted
                }
                
            } catch (err) {
                return {
                    result: false,
                    message: `${err}`
                };
            }
        }
    }
    
}

module.exports = GetOneBusinessPageInteractionsUseCase;
