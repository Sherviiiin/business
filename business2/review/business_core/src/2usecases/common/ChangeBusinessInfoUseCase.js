// src/2usecases/common/ChangeBusinessInfoUseCase.js
class ChangeBusinessInfoUseCase {
    constructor(commonRepository, changeBusinessInfoSchema, jwt) {
        this.commonRepository = commonRepository;
        this.changeBusinessInfoSchema = changeBusinessInfoSchema;
        this.jwt = jwt;
    }

    async execute(body, headers) {

        const {error , value} = this.changeBusinessInfoSchema.validate(body , {abortEarly: false, convert: true})
        if (error){
            return ({
                result: false,
                message:`Validation errors:\n ${error.details.map(err => err.message)}`
            });
        } else {
            if (!headers.authorization) {
                return res.status(401).json({
                    result: false,
                    message: 'Authorization header missing'
                });
            }

            const parts = headers.authorization.split(' ');
            if (parts[0] !== 'Bearer' || !parts[1]) {
                return res.status(401).json({
                    result: false,
                    message: 'Invalid authorization format'
                });
            }
            const token = parts[1];
            
            try {
                const decoded = this.jwt.verifyToken(token);

                if (!(decoded.role=="business")){
                    return {
                        result: false,
                        message: "Access denied.\nOnly Business account can access."
                    }
                }
                
                const business = await this.commonRepository.getBusinessById2(value.business_id)
                if (!business){
                    return {
                        result: false,
                        message: "Business NOT found!"
                    }
                }
                console.log(business)
                
                if (value.categories){
                    for (const categoryId of value.categories) {
                        const existing = await this.commonRepository.findOneBusinessCategory(value.business_id, categoryId);
                        
                        if (existing) {
                            // اگر رکورد موجود بود، حذف کن
                            await this.commonRepository.deleteOneBusinessCategory(value.business_id, categoryId);
                        } else {
                            // اگر نبود، رکورد جدید بساز
                            await this.commonRepository.createOneBusinessCategory(value.business_id, categoryId);
                        }
                    }
                    
                }
                
                delete value.categories;
                delete value.token;
                delete value.business_id;
                
                // تغییر مقادیر رکورد
                Object.assign(business, value); // مقداردهی جدید به بیزینس
                await business.save();


                return {
                    result: true,
                    message: `Business info \"businessID=${business.business_id}\" changed successfully.\n`
                }
            } catch (err) {
                return {
                    result: false,
                    message: `token is expired or not valid!\n${err}`
                };
            }
        }
        
    }
}

module.exports = ChangeBusinessInfoUseCase;