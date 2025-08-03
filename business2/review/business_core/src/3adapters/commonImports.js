const CommonRepository = require('./repositories/CommonRepository.js');

const GetBusinessesListUseCase = require('../2usecases/common/GetBusinessesListUseCase.js');
const GetOneBusinessUseCase = require('../2usecases/common/GetOneBusinessUseCase.js');

const GetCategoriesUseCase = require('../2usecases/common/GetCategoriesUseCase.js');
const GetCitiesUseCase = require('../2usecases/common/GetCitiesUseCase.js');

const CreateBusinessUseCase = require('../2usecases/common/CreateBusinessUseCase.js');
const ChangeBusinessInfoUseCase = require('../2usecases/common/ChangeBusinessInfoUseCase.js');

const CommonController = require('./controllers/CommonController.js');


const dotenv = require('dotenv');
dotenv.config({ path: './6config/.env' })

const { Op } = require('sequelize');

const JWTServices = require('../5services/JWTService.js');


const {filterValidationSchema, getOneBusinessInfoSchema,
    businessSchema, changeBusinessInfoSchema
    //bookCategorySchema, bookCitySchema,
} = require('./validators/commonValidation.js');
const {Business, BusinessStats,
    Category, BusinessCategory,
    City
} = require('../4frameworks/sequelize/associations.js');

// ساخت وابستگی‌ها
const jwt = new JWTServices(process.env.JWT_SECRET);

const commonRepository = new CommonRepository(Business, BusinessStats,
    Category, BusinessCategory,
    City
);

const getBusinessesListUseCase = new GetBusinessesListUseCase(commonRepository, filterValidationSchema, Op);
const getOneBusinessUseCase = new GetOneBusinessUseCase(commonRepository, getOneBusinessInfoSchema);

const getCategoriesUseCase = new GetCategoriesUseCase(commonRepository);
const getCitiesUseCase = new GetCitiesUseCase(commonRepository);

const createBusinessUseCase = new CreateBusinessUseCase(commonRepository, businessSchema);
const changeBusinessInfoUseCase = new ChangeBusinessInfoUseCase(commonRepository, changeBusinessInfoSchema, jwt);

// تزریق وابستگی‌ها
const controller = new CommonController(getOneBusinessUseCase, getBusinessesListUseCase,
    getCategoriesUseCase, getCitiesUseCase,
    createBusinessUseCase, changeBusinessInfoUseCase
);


module.exports = controller;
