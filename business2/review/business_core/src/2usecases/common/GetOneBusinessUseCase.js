// src/2usecases/common/GetOneBusinessUseCase.js
class GetOneBusinessUseCase {
    constructor(commonRepository, getOneBusinessSchema) {
        this.commonRepository = commonRepository;
        this.getOneBusinessSchema = getOneBusinessSchema;
    }

    async execute(query) {
        const {error , value} = this.getOneBusinessSchema.validate(query , {abortEarly: false})
        if (error){
            return {
                result: false,
                message:`Validation errors:\n ${error.details.map(err => err.message)}`
            };
        } else {
            try {
                //console.log(value.business_id)
                const business = await this.commonRepository.getBusinessById(value.business_id)
                if (!business){
                    return {
                        result: false,
                        message: "Business NOT found!"
                    }
                }
            
                //console.log(business)
                const formatted = {
                    business_id: business.business_id,
                    business_name: business.business_name,
                    business_city: business.city ? business.city.city_name : null,
                    
                    business_owner: business.business_owner,
                    business_address: business.business_address,
                    business_descriptions: business.descriptions,
                    business_phone_contact: business.business_phone_contact,
                    business_instagram: business.business_instagram,
                    business_x: business.business_x,
                    image_id: business.image_id,

                    business_categories: business.Categories.map(cat => cat.category_name),
                    
                    business_stats: business.business_stat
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

module.exports = GetOneBusinessUseCase;
