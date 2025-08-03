// src/2usecases/message/ChangeCommentUseCase.js
class ChangeCommentUseCase {
    constructor(messageRepository) {
        this.messageRepository = messageRepository;
    }

    async execute(data) {
        //console.log("STEP 0")
        if (!data.business_id) {
            console.error("Invalid business_id");
            return false;
        } else if (![0, 1].includes(data.op_type)) {
            console.error("Invalid operation type");
            return false;
        }

        try {

            if (data.op_type == 1){
                await this.messageRepository.increaseCommentCount(data.business_id);
            } else if (data.op_type == 0){
                await this.messageRepository.decreaseCommentCount(data.business_id);
            }
            

            return true;

        } catch (err) {
            console.error("Error increase Comment count in Repository", err.message);
            return false;
        }

    }
}

module.exports = ChangeCommentUseCase;
