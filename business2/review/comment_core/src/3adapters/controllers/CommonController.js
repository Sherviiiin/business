// src/3adapters/controllers/CommonController.js
class CommonController {
    constructor(getOneBusinessActivities, getOneUserActivities,
        getOneBusinessPageInteractions,
        createComment, createRate, createView, createSave,
        deleteOneComment
    ) {
        this.getOneBusinessActivitiesUseCase = getOneBusinessActivities;
        this.getOneUserActivitiesUseCase = getOneUserActivities;
        this.getOneBusinessPageInteractionsUseCase = getOneBusinessPageInteractions;

        this.createCommentUseCase = createComment;
        this.createRateUseCase = createRate;
        this.createViewUseCase = createView;
        this.createSaveUseCase = createSave;

        this.deleteOneCommentUseCase = deleteOneComment;
    }

    //-------------------------------------------------------------------------- GET Use Cases
    async getOneBusinessActivities(req, res) {
        try {
            const userData = req.query;
            const userDataHeader = req.headers;
            const user = await this.getOneBusinessActivitiesUseCase.execute(userData, userDataHeader);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error getting One Business Activities:\n", error);
            res.status(500).send({
                result: false,
                message: `Error getting One Business Activities:\n${error}`
            });
        }
    }

    async getOneUserActivities(req, res) {
        try {
            const userData = req.query;
            const userDataHeader = req.headers;
            const user = await this.getOneUserActivitiesUseCase.execute(userData, userDataHeader);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error getting One User Activities:\n", error);
            res.status(500).send({
                result: false,
                message: `Error getting One User Activities:\n${error}`
            });
        }
    }

    async getOneBusinessPageInteractions(req, res) {
        try {
            const userData = req.query;
            const user = await this.getOneBusinessPageInteractionsUseCase.execute(userData);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error getting One Business Page Interactions:\n", error);
            res.status(500).send({
                result: false,
                message: `Error getting One Business Page Interactions:\n${error}`
            });
        }
    }

    //-------------------------------------------------------------------------- CREATE Use Cases
    async createComment(req, res) {
        try {
            const userData = req.body;
            const userDataHeader = req.headers;
            const user = await this.createCommentUseCase.execute(userData, userDataHeader);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error creating Comment:\n", error);
            res.status(500).send({
                result: false,
                message: `Error creating Comment:\n${error}`
            });
        }
    }
    async createRate(req, res) {
        try {
            const userData = req.body;
            const userDataHeader = req.headers;
            const user = await this.createRateUseCase.execute(userData, userDataHeader);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error changing Rate:\n", error);
            res.status(500).send({
                result: false,
                message: `Error changing Rate:\n${error}`
            });
        }
    }
    async createView(req, res) {
        try {
            const userData = req.body;
            const userDataHeader = req.headers;
            const user = await this.createViewUseCase.execute(userData, userDataHeader);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error changing View:\n", error);
            res.status(500).send({
                result: false,
                message: `Error changing View:\n${error}`
            });
        }
    }
    async createSave(req, res) {
        try {
            const userData = req.body;
            const userDataHeader = req.headers;
            const user = await this.createSaveUseCase.execute(userData, userDataHeader);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error changing Save:\n", error);
            res.status(500).send({
                result: false,
                message: `Error changing Save:\n${error}`
            });
        }
    }

    //-------------------------------------------------------------------------- DELETE Use Cases
    async deleteOneComment(req, res) {
        try {
            const userData = req.body;
            const userDataHeader = req.headers;
            const user = await this.deleteOneCommentUseCase.execute(userData, userDataHeader);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error deleting Comment:\n", error);
            res.status(500).send({
                result: false,
                message: `Error deleting Comment:\n${error}`
            });
        }
    }

}

module.exports = CommonController;
