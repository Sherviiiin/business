// src/2usecases/common/GetCitiesUseCase.js
class GetCitiesUseCase {
    constructor(commonRepository) {
        this.commonRepository = commonRepository;
    }

    async execute() {

        try {
            const Cities = await this.commonRepository.getCities()
            if (!Cities){
                return {
                    result: false,
                    message: "Cities NOT found!"
                }
            }
        
            return {
                result: true,
                message: Cities
            }
            
        } catch (err) {
            return {
                result: false,
                message: `${err}`
            };
        }
        
    }
}

module.exports = GetCitiesUseCase;