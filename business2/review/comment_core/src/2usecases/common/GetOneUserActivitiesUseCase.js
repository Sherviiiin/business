// src/2usecases/common/GetOneUserActivitiesUseCase.js
class GetOneUserActivitiesUseCase {
    constructor(commonRepository, getOneUserActivitiesSchema, jwt) {
        this.commonRepository = commonRepository;
        this.getOneUserActivitiesSchema = getOneUserActivitiesSchema;
        this.jwt = jwt;

    }

    async execute(query, headers) {

        const {error , value} = this.getOneUserActivitiesSchema.validate(query , {abortEarly: false})
        if (error){
            return {
                result: false,
                message:`Validation errors:\n ${error.details.map(err => err.message)}`
            };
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


            //const token = query.token;
            
            try {
                const decoded = this.jwt.verifyToken(token);

                if (decoded.role !== 'admin' && decoded.role !== 'user'){
                    return {
                        result: false,
                        message: "NOT allowed to Access!"
                    }
                }
                if (decoded.role == 'admin' || decoded.role == 'user'){
                    console.log("VALID TOKEN");
                }
                
                
                const comments = await this.commonRepository.getOneUserComments(value.user_id);
                const rates = await this.commonRepository.getOneUserRates(value.user_id);
                const views = await this.commonRepository.getOneUserViews(value.user_id);
                const saves = await this.commonRepository.getOneUserSaves(value.user_id);
                
                const formatted = {
                    user_comments: comments,
                    user_rates: rates,
                    user_views: views,
                    user_saves: saves
                }
                
                return {
                    result: true,
                    message: formatted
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

module.exports = GetOneUserActivitiesUseCase;