const https = require('https')
const fs = require('fs')
const express = require('express')
const dotenv = require('dotenv')

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./6config/swagger.js');

const { connectRabbit } = require('./4frameworks/messageBroker/rabbitConnection.js');
dotenv.config({ path: './6config/.env' })
const path = require('path');
const options = {
    key: fs.readFileSync(path.join(__dirname, 'key.pem')),
    cert: fs.readFileSync(path.join(__dirname, 'cert.pem')),
};

const { Pool } = require('pg');
// تنظیمات دیتا‌بیس از env
const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "admin",
  password: process.env.DB_PASS || "password123",
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || "COMMENT_CORE"
});

async function createTablesIfNotExist() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS comment (
      comment_id SERIAL PRIMARY KEY,
      business_id INT NOT NULL,
      comment_by_roll VARCHAR(10) NOT NULL,
      commenter_id INT NOT NULL,
      reply_on_roll VARCHAR(10),
      reply_on_id INT,
      comment_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      comment_text TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS rate (
      rate_id SERIAL PRIMARY KEY,
      user_id INT NOT NULL,
      business_id INT NOT NULL,
      rate INT NOT NULL,
      rate_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS view (
      view_id SERIAL PRIMARY KEY,
      user_id INT NOT NULL,
      business_id INT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS save (
      save_id SERIAL PRIMARY KEY,
      user_id INT NOT NULL,
      business_id INT NOT NULL
    );
  `);
  console.log('Tables checked/created successfully!');
}

// ایجاد اپلیکیشن Express
const app = express();
// ایمپورت روت‌ها
const routes = require('./4frameworks/express/routes/routes.js');

// میدل‌ویرها
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/comment-core', routes);

// پورت سرور
const PORT = process.env.PORT || 3002;

async function bootstrap() {
    await createTablesIfNotExist(); // ← اضافه شد
    await connectRabbit(); // اتصال به RabbitMQ قبل از شروع سرور
    
    https.createServer(options, app).listen(PORT, () => {
        console.log(`HTTPS server is running on https://localhost:${PORT}`);
    });
}

bootstrap();
