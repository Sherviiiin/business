// src/2usecases/common/AdminLoginUseCase.js
class GetCategoriesUseCase {
    constructor(commonRepository) {
        this.commonRepository = commonRepository;
    }

    async execute() {

        try {
            console.log("came up here1")
            const Categories = await this.commonRepository.getCategories()
            if (!Categories){
                return {
                    result: false,
                    message: "Categories NOT found!"
                }
            }
            
            console.log("came up here2")
            return {
                result: true,
                message: Categories
            }
            
        } catch (err) {
            return {
                result: false,
                message: `${err}`
            };
        }
        
    }
}

module.exports = GetCategoriesUseCase;