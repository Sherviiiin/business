const MessageRepository = require('./repositories/MessageRepository.js');

const ChangeCommentUseCase = require('../2usecases/message/ChangeCommentUseCase.js');
const ChangeRateUseCase = require('../2usecases/message/ChangeRateUseCase.js');
const ChangeViewUseCase = require('../2usecases/message/ChangeViewUseCase.js');
const ChangeSaveUseCase = require('../2usecases/message/ChangeSaveUseCase.js');

const MessageController = require('./controllers/MessageController.js');


const {BusinessStats} = require('../4frameworks/sequelize/associations.js');
const messageRepository = new MessageRepository(BusinessStats);


const changeCommentUseCase = new ChangeCommentUseCase(messageRepository);
const changeRateUseCase = new ChangeRateUseCase(messageRepository);
const changeViewUseCase = new ChangeViewUseCase(messageRepository);
const changeSaveUseCase = new ChangeSaveUseCase(messageRepository);

// تزریق وابستگی‌ها
const messageController = new MessageController(changeCommentUseCase, changeRateUseCase,
    changeViewUseCase, changeSaveUseCase
);


module.exports = messageController;
