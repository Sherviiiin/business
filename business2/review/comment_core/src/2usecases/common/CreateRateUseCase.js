// src/2usecases/common/CreateRateUseCase.js
class CreateRateUseCase {
    constructor(commonRepository, rateSchema, jwt, publishRateMessage) {
        this.commonRepository = commonRepository;
        this.rateSchema = rateSchema;
        this.jwt = jwt;

        this.publishRateMessage = publishRateMessage;
    }

    async execute(body, headers) {
        const {error , value} = this.rateSchema.validate(body , {abortEarly: false})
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
                console.log("STEP 1")
                const decoded = this.jwt.verifyToken(token);
                console.log("STEP 2")

                if (decoded.role !== 'user'){
                    return {
                        result: false,
                        message: "NOT allowed to rate!"
                    }
                }
                if (decoded.role == 'user'){
                    console.log("VALID TOKEN");
                }
            
                delete value.token;

                const exist = await this.commonRepository.getOneRate(value.business_id, value.user_id)
                
                var newRate
                if (!exist){
                    newRate = await this.commonRepository.createRate(value)
                    
                    // قسمت مربوط به مسج بروکر
                    const data = {
                        business_id: value.business_id,
                        rate_type: value.rate,
                        op_type: 1
                    }
                    this.publishRateMessage(data)
                } else if (exist){
                    if (exist.rate == value.rate){
                        await this.commonRepository.deleteOneRate(value)

                        // قسمت مربوط به مسج بروکر
                        const data = {
                            business_id: value.business_id,
                            rate_type: value.rate,
                            op_type: 0
                        }
                        this.publishRateMessage(data)

                        return {
                            result: true,
                            message: `User \"id=${value.user_id}\" took out rate from business \"id=${value.business_id}\" successfully.`
                        }

                    } else {
                        newRate = await this.commonRepository.updateOneRate(value.business_id, value.user_id, value.rate)
                        // قسمت مربوط به مسج بروکر
                        const data = {
                            business_id: value.business_id,
                            rate_type: exist.rate,
                            op_type: 2,

                            new_rate_type: value.rate
                        }
                        this.publishRateMessage(data)

                        // قسمت مربوط به مسج بروکر
                        //const data2 = {
                        //    business_id: value.business_id,
                        //    rate_type: value.rate,
                        //    op_type: 1
                        //}
                        //this.publishRateMessage(data2)

                        return {
                            result: true,
                            message: `User \"id=${value.user_id}\" CHANGED rate on business \"id=${value.business_id}\" successfully.`
                        }
                    }
                }
                //const newRate = await this.commonRepository.createRate(value)
                
                return {
                    result: true,
                    message: `User \"id=${value.user_id}\" created rate on business \"id=${value.business_id}\" successfully.`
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

module.exports = CreateRateUseCase;
