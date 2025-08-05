CREATE DATABASE BUSINESS_CORE;


CREATE TABLE city(
    city_id SERIAL PRIMARY KEY,
    city_name VARCHAR(50) NOT NULL
);
CREATE TABLE business(
    business_id SERIAL PRIMARY KEY,
    city_id INT REFERENCES city(city_id),

    business_name VARCHAR(100),
    business_owner VARCHAR(100),
    business_address VARCHAR(255),
    descriptions VARCHAR(1000),

    business_phone_contact VARCHAR(11),
    business_instagram VARCHAR(50),
    business_x VARCHAR(50),

    -- NEW
    image_id VARCHAR(60)
);
CREATE TABLE business_stats(
    business_id INT PRIMARY KEY REFERENCES business(business_id),

    count_view INT,
    count_comments INT,
    count_all_rates INT,
    avg_rate NUMERIC(2,1),
    --avg_rate INT,
    count_save INT,

    count_rate_1 INT,
    count_rate_2 INT,
    count_rate_3 INT,
    count_rate_4 INT,
    count_rate_5 INT
);
---------------------------------------------------------------------
CREATE TABLE category(
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(50) NOT NULL
);
---------------------------------------------------------------------
CREATE TABLE business_category(
    business_category_id SERIAL PRIMARY KEY,
    business_id INT REFERENCES business(business_id),
    category_id INT REFERENCES category(category_id) ON DELETE CASCADE
);







---------------------------------------------------------------------
-- 10 business categories
INSERT INTO category (category_name) VALUES
('Restaurant'),
('Clothing Store'),
('Hair Salon'),
('Coffee Shop'),
('Supermarket'),
('Tech Company'),
('Educational Institute'),
('Gym'),
('Medical Clinic'),
('Car Dealership');

-- 10 cities
INSERT INTO city (city_name) VALUES
('New York'),
('Los Angeles'),
('Chicago'),
('Houston'),
('Phoenix'),
('Philadelphia'),
('San Antonio'),
('San Diego'),
('Dallas'),
('San Jose');

---------------------------------------------------------------------
INSERT INTO business (city_id, business_name, business_owner, business_address, descriptions, business_phone_contact, business_instagram, business_x)
VALUES 
(1, 'Alpha Tech', 'John Doe', '123 Tech Street', 'Leading tech solutions provider.', '09123456789', 'alpha.tech', 'alpha_x'),
(2, 'Beta Foods', 'Jane Smith', '45 Market Lane', 'Organic and healthy food supplier.', '09119876543', 'beta.foods', 'beta_x'),
(3, 'Gamma Books', 'Alice Johnson', '789 Book Rd', 'Specialized in educational books.', '09111223344', 'gamma.books', 'gamma_x'),
(4, 'Delta Fitness', 'Bob Brown', '321 Gym Ave', 'State-of-the-art fitness center.', '09112233445', 'delta.fitness', 'delta_x'),
(5, 'Epsilon Media', 'Charlie Black', '654 Media Blvd', 'Creative media and marketing.', '09113344556', 'epsilon.media', 'epsilon_x');

INSERT INTO business_stats (business_id, count_view, count_comments, count_all_rates, avg_rate, count_rate_1, count_rate_2, count_rate_3, count_rate_4, count_rate_5)
VALUES
(1, 5000, 120, 400, 4, 10, 20, 30, 100, 240),
(2, 3000, 80, 200, 3, 20, 40, 80, 40, 20),
(3, 8000, 200, 600, 5, 5, 10, 20, 65, 500),
(4, 1000, 20, 100, 2, 30, 50, 10, 5, 5),
(5, 4500, 150, 350, 4, 15, 25, 40, 70, 200);

INSERT INTO business_category (business_id, category_id) VALUES
(1, 1),  -- Business 1: Restaurant
(1, 4),  -- Business 1: Coffee Shop
(2, 2),  -- Business 2: Clothing Store
(2, 6),  -- Business 2: Tech Company
(3, 8),  -- Business 3: Gym
(3, 7),  -- Business 3: Educational Institute
(4, 9),  -- Business 4: Medical Clinic
(4, 3),  -- Business 4: Hair Salon
(5, 10), -- Business 5: Car Dealership
(5, 5);  -- Business 5: Supermarket


---------------------------------------------------------------------
