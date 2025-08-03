const https = require('https')
const fs = require('fs')
const express = require('express')
const dotenv = require('dotenv')

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./6config/swagger.js');

const { connectAndConsume } = require('./4frameworks/messageBroker/rabbitConnection.js');
//const { handleRating } = require('./2usecases/common/HandleRatingMessageUseCase.js');

//connectAndConsume();



dotenv.config({ path: './6config/.env' })
//dotenv.config();
const path = require('path');
const options = {
    key: fs.readFileSync(path.join(__dirname, 'key.pem')),
    cert: fs.readFileSync(path.join(__dirname, 'cert.pem')),
};


// ایجاد اپلیکیشن Express
const app = express();

// ایمپورت روت‌ها
//const userRoutes = require('./4frameworks/express/routes/userRoutes.js');
//const adminRoutes = require('./4frameworks/express/routes/adminRoutes.js');
const routes = require('./4frameworks/express/routes/routes.js');

// میدل‌ویرها
app.use(express.json());
//app.use((req, res, next) => {
//    const forwardedBy = req.headers[process.env.GW_PARAM];
//    if (forwardedBy !== process.env.GW_KEY) {
//        return res.status(403).send('Access denied');
//    }
//    next();
//});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
//app.use((req, res, next) => {
//    console.log(`${req.method} ${req.url}`);
//    next();
//});


// هدایت درخواست‌ها به روت‌ها
//app.use('/core/users', userRoutes);
//app.use('/core/admin', adminRoutes);
app.use('/business-core', routes);

// پورت سرور
const PORT = process.env.PORT || 3001;
//https.createServer(options, app).listen(PORT, () => {
//    console.log(`HTTPS server is running on https://localhost:${PORT}`);
//});

async function bootstrap() {
    try {
        await connectAndConsume(); // اتصال به RabbitMQ
        
        https.createServer(options, app).listen(PORT, () => {
            console.log(`HTTPS server is running on https://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start service:', err.message);
    }
}

bootstrap();
