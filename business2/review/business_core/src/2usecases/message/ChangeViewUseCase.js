// src/2usecases/message/ChangeViewUseCase.js
class ChangeViewUseCase {
    constructor(messageRepository) {
        this.messageRepository = messageRepository;
    }

    async execute(data) {
        //console.log("STEP 0")
        if (!data.business_id) {
            console.error("Invalid business_id");
            return false;
        }

        try {

            await this.messageRepository.increaseViewCount(data.business_id);

            return true;

        } catch (err) {
            console.error("Error increase View count in Repository", err.message);
            return false;
        }

    }
}

module.exports = ChangeViewUseCase;