// src/3adapters/controllers/MessageController.js
class MessageController {
    constructor(changeComment, changeRate,
        changeView, changeSave
    ) {
        this.changeCommentUseCase = changeComment;
        this.changeRateUseCase = changeRate;
        this.changeViewUseCase = changeView;
        this.changeSaveUseCase = changeSave;
    }

    //-------------------------------------------------------------------------- Message Use Cases
    async changeComment(userData) {
        try {
            const user = await this.changeCommentUseCase.execute(userData);

            if (user == false){
                return false
            }
            return true

        } catch (error) {
            console.error("Error adding Businesses Comment count:\n", error);
            return false
        }
    }

    async changeRate(userData) {
        try {
            const user = await this.changeRateUseCase.execute(userData);

            if (user == false){
                return false
            }
            return true

        } catch (error) {
            console.error("Error adding Businesses Rate count:\n", error);
            return false
        }
    }

    async changeView(userData) {
        try {
            const user = await this.changeViewUseCase.execute(userData);

            if (user == false){
                return false
            }
            return true

        } catch (error) {
            console.error("Error adding Businesses View count:\n", error);
            return false
        }
    }
    async changeSave(userData) {
        try {
            const user = await this.changeSaveUseCase.execute(userData);

            if (user == false){
                return false
            }
            return true

        } catch (error) {
            console.error("Error adding Businesses Save count:\n", error);
            return false
        }
    }
}

module.exports = MessageController;
