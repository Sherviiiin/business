const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Business Review',
            version: '1.0.0',
            description: 'API Documentaion for Business Review project'
        },
        servers: [
            {
                url: 'https://localhost:442',
                description: 'BUSINESS CORE server'
            }
        ]
    },
    apis: ['./src/4frameworks/express/routes/**/*.js'] // مسیر فایل‌های API (مثلاً فایل route)
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;
