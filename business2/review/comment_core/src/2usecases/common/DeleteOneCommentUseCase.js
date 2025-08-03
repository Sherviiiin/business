// src/2usecases/common/DeleteOneCommentUseCase.js
class DeleteOneCommentUseCase {
    constructor(commonRepository, deleteCommentSchema, jwt, publishCommentMessage) {
        this.commonRepository = commonRepository;
        this.deleteCommentSchema = deleteCommentSchema;
        this.jwt = jwt;

        this.publishCommentMessage = publishCommentMessage;
    }

    async execute(query, headers) {

        const {error , value} = this.deleteCommentSchema.validate(query , {abortEarly: false})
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

                if (!(decoded.role=="admin")){
                    return {
                        result: false,
                        message: "Access denied.\nOnly Admin can access."
                    }
                }
                
                
                const record = await this.commonRepository.getOneCommentByCommentID(value.comment_id);
                if (!(record)){
                    return {
                        result: false,
                        message: `Comment with id ${value.comment_id} does NOT exist!`
                    }
                }
                
                const deleted_userComment = await this.commonRepository.deleteOneCommentByCommentID(value.comment_id);

                // قسمت مربوط به مسج بروکر
                const data = {
                    business_id: record.business_id,
                    op_type: 0
                }
                this.publishCommentMessage(data)

                return {
                    result: true,
                    message: `Admin deleted comment \"id=${deleted_userComment.comment_id}\" successfully.`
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

module.exports = DeleteOneCommentUseCase;