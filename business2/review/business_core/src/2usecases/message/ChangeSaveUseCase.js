// src/2usecases/message/ChangeSaveUseCase.js
class ChangeSaveUseCase {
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
                await this.messageRepository.increaseSaveCount(data.business_id)

            } else if (data.op_type == 0){
                await this.messageRepository.decreaseSaveCount(data.business_id)
            }

            return true;

        } catch (err) {
            console.error("Error increase/decrease Save count in Repository", err.message);
            return false;
        }

    }
}

module.exports = ChangeSaveUseCase;