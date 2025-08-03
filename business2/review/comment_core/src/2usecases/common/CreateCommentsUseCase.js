// src/2usecases/common/CreateCommentUseCase.js
class CreateCommentUseCase {
    constructor(commonRepository, commentSchema, jwt, publishCommentMessage) {
        this.commonRepository = commonRepository;
        this.commentSchema = commentSchema;
        this.jwt = jwt;

        this.publishCommentMessage = publishCommentMessage;
    }

async execute(body, headers) {

    const {error , value} = this.commentSchema.validate(body , {abortEarly: false})
    if (error){
        return ({
            result: false,
            message:`Validation errors:\n ${error.details.map(err => err.message)}`
        });
    } else {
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
        const token = parts[1];

        try {
            const decoded = this.jwt.verifyToken(token);

            if (decoded.role !== 'business' && decoded.role !== 'user'){
                return {
                    result: false,
                    message: "NOT allowed to comment!"
                }
            }
            if (decoded.role == 'business' || decoded.role == 'user'){
                console.log("VALID TOKEN");
            }
        
            delete value.token;
            
            const newComment = await this.commonRepository.createComment(value)
            
            const data = {
                business_id: newComment.business_id,
                op_type: 1
            }
            this.publishCommentMessage(data)
            
            return {
                result: true,
                message: `Role ${newComment.comment_by_roll} \"id=${newComment.commenter_id}\" created new comment on business \"id=${newComment.business_id}\" successfully.`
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

module.exports = CreateCommentUseCase;