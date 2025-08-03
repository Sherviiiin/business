const CommonRepository = require('./repositories/CommonRepository.js');

const GetOneBusinessActivitiesUseCase = require('../2usecases/common/GetOneBusinessActivitiesUseCase.js');
const GetOneUserActivitiesUseCase = require('../2usecases/common/GetOneUserActivitiesUseCase.js');
const GetOneBusinessPageInteractionsUseCase = require('../2usecases/common/GetOneBusinessPageInteractionsUseCase.js');

const CreateCommentUseCase = require('../2usecases/common/CreateCommentsUseCase.js');
const CreateRateUseCase = require('../2usecases/common/CreateRateUseCase.js');
const CreateViewUseCase = require('../2usecases/common/CreateViewUseCase.js');
const CreateSaveUseCase = require('../2usecases/common/CreateSaveUseCase.js');

const DeleteOneCommentUseCase = require('../2usecases/common/DeleteOneCommentUseCase.js');

const CommonController = require('./controllers/CommonController.js');


const {publishCommentMessage, publishRateMessage,
    publishViewMessage, publishSaveMessage
} = require('./messageBroker/RabbitPublisher.js')

const dotenv = require('dotenv');
dotenv.config({ path: './6config/.env' })


const JWTServices = require('../5services/JWTService.js');


const {deleteCommentSchema,
    commentSchema, rateSchema, viewORSaveSchema,
    getOneUserActivitiesSchema,
    getOneBusinessActivitiesSchema,
    getOneBusinessIntractionsSchema
} = require('./validators/commonValidation.js');
const {
    Comment, Rate,
    View, Save
} = require('../4frameworks/sequelize/associations.js');

// ساخت وابستگی‌ها
const jwt = new JWTServices(process.env.JWT_SECRET);

const commonRepository = new CommonRepository(
    Comment, Rate,
    View, Save
);

const getOneBusinessActivitiesUseCase = new GetOneBusinessActivitiesUseCase(commonRepository, getOneBusinessActivitiesSchema, jwt);
const getOneUserActivitiesUseCase = new GetOneUserActivitiesUseCase(commonRepository, getOneUserActivitiesSchema, jwt);
const getOneBusinessPageInteractionsUseCase = new GetOneBusinessPageInteractionsUseCase(commonRepository, getOneBusinessIntractionsSchema);

const createCommentUseCase = new CreateCommentUseCase(commonRepository, commentSchema, jwt, publishCommentMessage);
const createRateUseCase = new CreateRateUseCase(commonRepository, rateSchema, jwt, publishRateMessage);
const createViewUseCase = new CreateViewUseCase(commonRepository, viewORSaveSchema, jwt, publishViewMessage);
const createSaveUseCase = new CreateSaveUseCase(commonRepository, viewORSaveSchema, jwt, publishSaveMessage);

const deleteOneCommentUseCase = new DeleteOneCommentUseCase(commonRepository, deleteCommentSchema, jwt, publishCommentMessage);

// تزریق وابستگی‌ها
const controller = new CommonController(
    getOneBusinessActivitiesUseCase, getOneUserActivitiesUseCase,
    getOneBusinessPageInteractionsUseCase,
    createCommentUseCase, createRateUseCase, createViewUseCase, createSaveUseCase,
    deleteOneCommentUseCase
);


module.exports = controller;
