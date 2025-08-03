// src/2usecases/common/CreateViewUseCase.js
class CreateViewUseCase {
    constructor(commonRepository, viewORSaveSchema, jwt, publishViewMessage) {
        this.commonRepository = commonRepository;
        this.viewORSaveSchema = viewORSaveSchema;
        this.jwt = jwt;

        this.publishViewMessage = publishViewMessage;
    }

    async execute(body, headers) {
        const {error , value} = this.viewORSaveSchema.validate(body , {abortEarly: false})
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
            
            try {
                const decoded = this.jwt.verifyToken(token);

                if (decoded.role !== 'user'){
                    return {
                        result: false,
                        message: "NOT allowed to view!"
                    }
                }
                if (decoded.role == 'user'){
                    console.log("VALID TOKEN");
                }
            
                delete value.token;

                const exist = await this.commonRepository.getOneView(value.business_id, value.user_id)
                
                var newView
                if (!exist){
                    newView = await this.commonRepository.createView(value)

                    // قسمت مربوط به مسج بروکر
                    const data = {
                        business_id: value.business_id
                    }
                    this.publishViewMessage(data)

                    return {
                        result: true,
                        message: `User \"id=${value.user_id}\" viewed business \"id=${value.business_id}\" successfully.`
                    }
                    
                } else if (exist){
                    return {
                        result: true,
                        message: `Has viewed business \"id=${value.business_id}\" BEFORE.`
                    }
                }
                //const newView = await this.commonRepository.createView(value)

            } catch (err) {
                return {
                    result: false,
                    message: `token is expired or not valid!\n${err}`
                };
            }
        }
    }
    
}

module.exports = CreateViewUseCase;
