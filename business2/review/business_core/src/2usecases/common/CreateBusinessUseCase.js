// src/2usecases/common/CreateBusinessUseCase.js
class CreateBusinessUseCase {
    constructor(commonRepository, createBusinessSchema) {
        this.commonRepository = commonRepository;
        this.createBusinessSchema = createBusinessSchema;
    }

    async execute(body) {

        console.log("STEP 0")
        const {error , value} = this.createBusinessSchema.validate(body , {abortEarly: false})
        if (error){
            return {
                result: false,
                message:`Validation errors:\n ${error.details.map(err => err.message)}`
            };
        } else {            
            
            try {

                const { categories } = value;
                delete value.categories;

                console.log("STEP 1")
                const created_business = await this.commonRepository.createBusiness(value);

                console.log("STEP 2")
                await this.commonRepository.createBusinessCategories(created_business.business_id, categories);

                console.log("STEP 3")
                await this.commonRepository.createBusinessStats(created_business.business_id);

                return {
                    result: true,
                    message: `New business \"id=${created_business.business_id}\" with \"name=${created_business.business_name}\" created successfully.`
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

module.exports = CreateBusinessUseCase;
