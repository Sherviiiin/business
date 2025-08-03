const Joi = require('joi');

// ولیدیشن کامنت
const commentSchema = Joi.object({
    business_id: Joi.number().integer().positive().required().messages({
        'number.base': 'شناسه کسب‌وکار باید عدد باشد.',
        'any.required': 'شناسه کسب‌وکار الزامی است.'
    }),
    comment_by_roll: Joi.string().max(10).required().messages({
        'string.base': 'نقش کامنت‌گذار باید رشته باشد.',
        'string.max': 'نقش کامنت‌گذار نباید بیش از ۱۰ کاراکتر باشد.',
        'any.required': 'نقش کامنت‌گذار الزامی است.'
    }),
    commenter_id: Joi.alternatives().try(
        Joi.number().integer().positive(),
        Joi.string().guid({ version: ['uuidv4', 'uuidv5'] })
    ).required().messages({
        'alternatives.types': 'شناسه کامنت‌گذار باید عدد مثبت یا uuid باشد.',
        'any.required': 'شناسه کامنت‌گذار الزامی است.'
    }),
    commenter_name: Joi.string().max(100).optional(),
    reply_on_roll: Joi.string().max(10).optional().messages({
        'string.base': 'نقش کاربر ریپلای شونده باید رشته باشد.',
        'string.max': 'نقش کاربر ریپلای شونده نباید بیش از ۱۰ کاراکتر باشد.'
    }),
    reply_on_id: Joi.alternatives().try(
        Joi.string().guid({ version: ['uuidv4', 'uuidv5'] }),
        Joi.number().integer().positive(),
        Joi.allow(null)
    ).optional().messages({
        'alternatives.types': 'ReplyOn ID must be a positive integer or uuid.',
    }),
    comment_text: Joi.string().required().messages({
        'string.base': 'متن کامنت باید رشته باشد.',
        'any.required': 'متن کامنت الزامی است.'
    }),
    media_id: Joi.string().allow(null).optional()
});


// ولیدیشن rate
const rateSchema = Joi.object({
    //token: Joi.string().required()
    //    .messages({
    //        'string.base': 'توکن باید یک رشته باشد.',
    //        'any.required': 'توکن الزامی است.'
    //    }),
    user_id: Joi.string().guid({ version: ['uuidv4', 'uuidv5'] }).required().messages({
        'string.guid': 'شناسه کاربر باید uuid معتبر باشد.',
        'any.required': 'شناسه کاربر الزامی است.'
    }),
    business_id: Joi.number().integer().positive().required().messages({
        'number.base': 'شناسه کسب‌وکار باید عدد مثبت باشد.',
        'any.required': 'شناسه کسب‌وکار الزامی است.'
    }),
    rate: Joi.number().integer().min(1).max(5).required().messages({
        'number.base': 'امتیاز باید عدد صحیح باشد.',
        'number.min': 'امتیاز باید حداقل ۱ باشد.',
        'number.max': 'امتیاز نباید بیشتر از ۵ باشد.',
        'any.required': 'امتیاز الزامی است.'
    })
});

// ولیدیشن view و save
const viewORSaveSchema = Joi.object({
    //token: Joi.string().required()
    //    .messages({
    //        'string.base': 'توکن باید یک رشته باشد.',
    //        'any.required': 'توکن الزامی است.'
    //    }),
    user_id: Joi.string().guid({ version: ['uuidv4', 'uuidv5'] }).required().messages({
        'string.guid': 'شناسه کاربر باید uuid معتبر باشد.',
        'any.required': 'شناسه کاربر الزامی است.'
    }),
    business_id: Joi.number().integer().positive().required().messages({
        'number.base': 'شناسه کسب‌وکار باید عدد مثبت باشد.',
        'any.required': 'شناسه کسب‌وکار الزامی است.'
    })
});

const getOneBusinessActivitiesSchema = Joi.object({
    //token: Joi.string().required()
    //    .messages({
    //        'string.base': 'توکن باید یک رشته باشد.',
    //        'any.required': 'توکن الزامی است.'
    //    }),
    business_id: Joi.number().integer().required()
});
const getOneUserActivitiesSchema = Joi.object({
    //token: Joi.string().required()
    //    .messages({
    //        'string.base': 'توکن باید یک رشته باشد.',
    //        'any.required': 'توکن الزامی است.'
    //    }),
    user_id: Joi.string().guid({ version: ['uuidv4', 'uuidv5'] }).required()
});
const getOneBusinessIntractionsSchema = Joi.object({
    business_id: Joi.number().integer().required()
});

const deleteCommentSchema = Joi.object({
    //token: Joi.string().required()
    //    .messages({
    //        'string.base': 'توکن باید یک رشته باشد.',
    //        'any.required': 'توکن الزامی است.'
    //    }),
    comment_id: Joi.number().integer().required()
});


module.exports = {deleteCommentSchema,
    commentSchema, rateSchema, viewORSaveSchema,
    getOneUserActivitiesSchema,
    getOneBusinessActivitiesSchema,
    getOneBusinessIntractionsSchema
};