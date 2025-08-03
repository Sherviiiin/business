// src/2usecases/common/GetOneBusinessActivitiesUseCase.js
class GetOneBusinessActivitiesUseCase {
    constructor(commonRepository, getOneBusinessActivitiesSchema, jwt) {
        this.commonRepository = commonRepository;
        this.getOneBusinessActivitiesSchema = getOneBusinessActivitiesSchema;
        this.jwt = jwt;
    }

    async execute(query) {
        const { error, value } = this.getOneBusinessActivitiesSchema.validate(query, { abortEarly: false });
        if (error) {
            return {
                result: false,
                message: `Validation errors:\n ${error.details.map(err => err.message)}`
            };
        } else {
            // *** فقط همین! هیچ توکن و role چک نکن ***
            try {
                const businessComments = await this.commonRepository.getCommentsByBusinessID(value.business_id);
                return {
                    result: true,
                    message: businessComments
                }
            } catch (err) {
                return {
                    result: false,
                    message: `Error getting business comments:\n${err}`
                };
            }
        }
    }
}

module.exports = GetOneBusinessActivitiesUseCase;
