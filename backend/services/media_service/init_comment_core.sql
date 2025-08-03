-- ایجاد دیتابیس (اگر نبود)
CREATE DATABASE COMMENT_CORE;

-- وصل شدن به دیتابیس
\c COMMENT_CORE

-- فعال‌سازی uuid-ossp برای تولید UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ساخت جدول‌ها با uuid
CREATE TABLE IF NOT EXISTS comment (
    comment_id SERIAL PRIMARY KEY,
    business_id INT NOT NULL,
    comment_by_roll VARCHAR(10) NOT NULL,
    commenter_id UUID NOT NULL,
    commenter_name VARCHAR(100) NOT NULL DEFAULT 'User',
    media_id VARCHAR(100),
    reply_on_roll VARCHAR(10),
    reply_on_id UUID,
    comment_date TIMESTAMP NOT NULL DEFAULT NOW(),
    comment_text TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS rate (
    rate_id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL,
    business_id INT NOT NULL,
    rate INT NOT NULL,
    rate_date TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS view (
    view_id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL,
    business_id INT NOT NULL
);

CREATE TABLE IF NOT EXISTS save (
    save_id SERIAL PRIMARY KEY,
    user_id UUID NOT NULL,
    business_id INT NOT NULL
);
