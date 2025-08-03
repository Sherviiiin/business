// src/3adapters/controllers/CommonController.js
class CommonController {
    constructor(getOneBusiness, getBusinessesList,
        getCategories, getCities,
        createBusiness, changeBusinessInfo
    ) {
        this.getOneBusinessUseCase = getOneBusiness;
        this.getBusinessesListUseCase = getBusinessesList;

        this.getCategoriesUseCase = getCategories;
        this.getCitiesUseCase = getCities;

        this.createBusinessUseCase = createBusiness;
        this.changeBusinessInfoUseCase = changeBusinessInfo;
    }

    //-------------------------------------------------------------------------- Common GET Use Cases
    async getOneBusiness(req, res) {
        try {
            const userData = req.query;
            const user = await this.getOneBusinessUseCase.execute(userData);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error getting 1 Business:\n", error);
            res.status(500).send({
                result: false,
                message: `Error getting 1 Business:\n${error}`
            });
        }
    }

    async getBusinessesList(req, res) {
        try {
            const userData = req.query;
            const user = await this.getBusinessesListUseCase.execute(userData);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error getting Businesses List:\n", error);
            res.status(500).send({
                result: false,
                message: `Error getting Businesses List:\n${error}`
            });
        }
    }

    async getCategories(req, res) {
        try {
            //const userData = req.query;
            const user = await this.getCategoriesUseCase.execute();

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error getting Businesses Categories:\n", error);
            res.status(500).send({
                result: false,
                message: `Error getting Businesses Categories:\n${error}`
            });
        }
    }
async getCities(req, res) {
  try {
    const result = await this.getCitiesUseCase.execute();

    if (!result.result) {
      return res.status(404).json(result);
    }
    return res.status(200).json(result);

  } catch (error) {
    console.error("Error getting Business Cities:\n", error);
    return res.status(500).json({
      result: false,
      message: `Error getting Business Cities:\n${error.message || error}`
    });
  }
}


    //-------------------------------------------------------------------------- CREATE-1 Use Cases
    async createBusiness(req, res) {
        try {
            const userData = req.body;
            const user = await this.createBusinessUseCase.execute(userData);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error creating Business:\n", error);
            res.status(500).send({
                result: false,
                message: `Error creating Business:\n${error}`
            });
        }
    }
    //-------------------------------------------------------------------------- CHANGE Use Cases
    async changeBusinessInfo(req, res) {
        try {
            const userData = req.body;
            const userDataHeader = req.headers;
            const user = await this.changeBusinessInfoUseCase.execute(userData, userDataHeader);

            if (user.result == false){
                return res.status(400).send(user);
            }
            res.status(200).send(user);

        } catch (error) {
            console.error("Error changing Business Info:\n", error);
            res.status(500).send({
                result: false,
                message: `Error changing Business Info:\n${error}`
            });
        }
    }

}

module.exports = CommonController;
