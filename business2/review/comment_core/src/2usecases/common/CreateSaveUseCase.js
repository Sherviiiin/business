class CreateSaveUseCase {
    constructor(commonRepository, viewORSaveSchema, jwt, publishSaveMessage) {
        this.commonRepository = commonRepository;
        this.viewORSaveSchema = viewORSaveSchema;
        this.jwt = jwt;
        this.publishSaveMessage = publishSaveMessage;
    }

    async execute(body, headers) {
        const { error, value } = this.viewORSaveSchema.validate(body, { abortEarly: false });
        if (error) {
            return {
                result: false,
                message: `Validation errors:\n ${error.details.map(err => err.message)}`
            };
        } else {
            // ---------------------------- اصلاح این بخش ----------------------------
            if (!headers.authorization) {
                return {
                    result: false,
                    message: 'Authorization header missing'
                };
            }

            const parts = headers.authorization.split(' ');
            if (parts[0] !== 'Bearer' || !parts[1]) {
                return {
                    result: false,
                    message: 'Invalid authorization format'
                };
            }
            // -----------------------------------------------------------------------

            const token = parts[1];

            try {
                const decoded = this.jwt.verifyToken(token);

                if (decoded.role !== 'user') {
                    return {
                        result: false,
                        message: "NOT allowed to save!"
                    }
                }
                if (decoded.role == 'user') {
                    console.log("VALID TOKEN");
                }

                delete value.token;

                const exist = await this.commonRepository.getOneSave(value.business_id, value.user_id)

                var newSave
                if (!exist) {
                    newSave = await this.commonRepository.createSave(value)

                    // قسمت مربوط به مسج بروکر
                    const data = {
                        business_id: value.business_id,
                        op_type: 1
                    }
                    this.publishSaveMessage(data)

                    return {
                        result: true,
                        message: `User \"id=${value.user_id}\" saved business \"id=${value.business_id}\" successfully.`
                    }
                } else if (exist) {
                    await this.commonRepository.deleteOneSave(value)

                    // قسمت مربوط به مسج بروکر
                    const data = {
                        business_id: value.business_id,
                        op_type: 0
                    }
                    this.publishSaveMessage(data)

                    return {
                        result: true,
                        message: `User \"id=${value.user_id}\" UNsaved business \"id=${value.business_id}\" successfully.`
                    }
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

module.exports = CreateSaveUseCase;
