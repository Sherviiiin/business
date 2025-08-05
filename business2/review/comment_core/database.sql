CREATE DATABASE COMMENT_CORE;


CREATE TABLE comment (
    comment_id SERIAL PRIMARY KEY,
    business_id INT NOT NULL,

    comment_by_roll VARCHAR(10) NOT NULL,

    -- CHANGE
    commenter_id UUID NOT NULL,
    --commenter_id INT NOT NULL,

    -- NEW
    commenter_name VARCHAR(100),
    -- NEW
    media_id VARCHAR(100),

    reply_on_roll VARCHAR(10),   -- نقش کامنتی که روش ریپلای انجام شده
    reply_on_id INT,             -- آیدی کامنتی که روش ریپلای انجام شده

    comment_date TIMESTAMP NOT NULL,
    comment_text TEXT NOT NULL
);
CREATE TABLE rate (
    rate_id SERIAL PRIMARY KEY,

    -- CHANGE
    user_id UUID NOT NULL,
    --user_id INT NOT NULL,

    business_id INT NOT NULL,

    rate INT NOT NULL,
    rate_date TIMESTAMP NOT NULL
);
CREATE TABLE view (
    view_id SERIAL PRIMARY KEY,

    -- CHANGE
    user_id UUID NOT NULL,
    --user_id INT NOT NULL,
    
    business_id INT NOT NULL
);
CREATE TABLE save (
    save_id SERIAL PRIMARY KEY,
    
    -- CHANGE
    user_id UUID NOT NULL,
    --user_id INT NOT NULL,
    
    business_id INT NOT NULL
);

