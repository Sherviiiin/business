const Joi = require('joi');
//const Admin = require('../../4frameworks/sequelize/admin');

const filterValidationSchema = Joi.object({
    business_name: Joi.string().optional(), // رشته اختیاری

    categories: Joi.alternatives().try(
        Joi.array().items(Joi.number().integer()), // آرایه‌ای از اعداد صحیح
        Joi.string().pattern(/^\d+(,\d+)*$/) // رشته‌ای از اعداد صحیح جدا شده با کاما
    ).optional(),

    cities: Joi.alternatives().try(
        Joi.array().items(Joi.number().integer()), // آرایه‌ای از اعداد صحیح
        Joi.string().pattern(/^\d+(,\d+)*$/) // رشته‌ای از اعداد صحیح جدا شده با کاما
    ).optional(),

    offset: Joi.number().integer().min(1).optional(), // عدد صحیح و بزرگتر یا مساوی ۱
    sort_by: Joi.string().valid(
        'most_view', 'lowest_view', 'most_comment', 'lowest_comment', 'most_avg_rate', 'lowest_avg_rate'
    ).optional() // یکی از مقادیر معتبر
});

const getOneBusinessInfoSchema = Joi.object({
    business_id: Joi.number().integer().required()
});




const changeBusinessInfoSchema = Joi.object({
    //token: Joi.string().required()
    //    .messages({
    //        'string.base': 'توکن باید یک رشته باشد.',
    //        'any.required': 'توکن الزامی است.'
    //    }),
    business_id: Joi.number().integer().positive().required()
        .messages({
            'number.base': 'شناسه بیزینس باید یک عدد باشد.',
            'number.integer': 'شناسه بیزینس باید عدد طبیعی باشد.',
            'number.positive': 'شناسه بیزینس باید عددی مثبت باشد.',
            'any.required': 'شناسه بیزینس الزامی است.'
        }),
    city_id: Joi.number().integer().positive().optional().messages({
        'number.base': 'شناسه شهر باید عدد صحیح باشد.',
        'number.integer': 'شناسه شهر باید عدد طبیعی باشد.',
        'number.positive': 'شناسه شهر باید مثبت باشد.',
    }),
    business_name: Joi.string().max(100).optional().messages({
        'string.base': 'نام کسب‌وکار باید یک رشته باشد.',
        'string.max': 'نام کسب‌وکار نباید بیش از 100 کاراکتر باشد.',
    }),
    business_owner: Joi.string().max(100).optional().messages({
        'string.base': 'نام مالک باید یک رشته باشد.',
        'string.max': 'نام مالک نباید بیش از 100 کاراکتر باشد.',
    }),
    business_address: Joi.string().max(255).optional().messages({
        'string.base': 'آدرس باید یک رشته باشد.',
        'string.max': 'آدرس نباید بیش از 255 کاراکتر باشد.'
    }),
    descriptions: Joi.string().max(1000).optional().messages({
        'string.base': 'توضیحات باید یک رشته باشد.',
        'string.max': 'توضیحات نباید بیش از 1000 کاراکتر باشد.'
    }),
    business_phone_contact: Joi.string().pattern(/^\d{11}$/).optional().messages({
        'string.pattern.base': 'شماره تماس باید 11 رقم باشد و باید رشته باشد.',
    }),
    business_instagram: Joi.string().max(50).optional().messages({
        'string.base': 'آیدی اینستاگرام باید یک رشته باشد.',
        'string.max': 'آیدی اینستاگرام نباید بیش از 50 کاراکتر باشد.'
    }),
    business_x: Joi.string().max(50).optional().messages({
        'string.base': 'آیدی X باید یک رشته باشد.',
        'string.max': 'آیدی X نباید بیش از 50 کاراکتر باشد.'
    }),
    categories: Joi.array().items(Joi.number().integer()).min(0).optional().messages({
        'array.base': 'دسته‌بندی‌ها باید آرایه‌ای از اعداد طبیعی باشند.',
    })
}).required();


const businessSchema = Joi.object({
    city_id: Joi.number().integer().positive().required().messages({
        'number.base': 'شناسه شهر باید عدد صحیح باشد.',
        'number.integer': 'شناسه شهر باید عدد طبیعی باشد.',
        'number.positive': 'شناسه شهر باید مثبت باشد.',
        'any.required': 'شناسه شهر الزامی است.'
    }),
    business_name: Joi.string().max(100).required().messages({
        'string.base': 'نام کسب‌وکار باید یک رشته باشد.',
        'string.max': 'نام کسب‌وکار نباید بیش از 100 کاراکتر باشد.',
        'any.required': 'نام کسب‌وکار الزامی است.'
    }),
    business_owner: Joi.string().max(100).required().messages({
        'string.base': 'نام مالک باید یک رشته باشد.',
        'string.max': 'نام مالک نباید بیش از 100 کاراکتر باشد.',
        'any.required': 'نام مالک الزامی است.'
    }),
    business_address: Joi.string().max(255).optional().messages({
        'string.base': 'آدرس باید یک رشته باشد.',
        'string.max': 'آدرس نباید بیش از 255 کاراکتر باشد.'
    }),
    descriptions: Joi.string().max(1000).optional().messages({
        'string.base': 'توضیحات باید یک رشته باشد.',
        'string.max': 'توضیحات نباید بیش از 1000 کاراکتر باشد.'
    }),
    business_phone_contact: Joi.string().pattern(/^\d{11}$/).required().messages({
        'string.pattern.base': ' شماره تماس باید 11 رقم باشد و یک رشته باشد.',
        'any.required': 'شماره تماس الزامی است.'
    }),
    business_instagram: Joi.string().max(50).optional().messages({
        'string.base': 'آیدی اینستاگرام باید یک رشته باشد.',
        'string.max': 'آیدی اینستاگرام نباید بیش از 50 کاراکتر باشد.'
    }),
    business_x: Joi.string().max(50).optional().messages({
        'string.base': 'آیدی X باید یک رشته باشد.',
        'string.max': 'آیدی X نباید بیش از 50 کاراکتر باشد.'
    }),
    image_id: Joi.string().allow('', null).optional(),
    categories: Joi.array().items(Joi.number().integer()).min(0).optional().messages({
        'array.base': 'دسته‌بندی‌ها باید آرایه‌ای از اعداد طبیعی باشند.',
        //'array.min': 'حداقل یک دسته‌بندی باید انتخاب شود.',
        //'any.required': 'دسته‌بندی‌ها الزامی است.'
    })

});


module.exports = {filterValidationSchema, getOneBusinessInfoSchema,
    businessSchema, changeBusinessInfoSchema
};

