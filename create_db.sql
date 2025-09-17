CREATE DATABASE IF NOT EXISTS phoenix_outfitters;
USE phoenix_outfitters;

CREATE TABLE IF NOT EXISTS products (
    RecNumber INT AUTO_INCREMENT PRIMARY KEY,
    id VARCHAR(10) NOT NULL UNIQUE,
    Name VARCHAR(50) NOT NULL,
    Description VARCHAR(150),
    Cost DECIMAL(10, 2) NOT NULL
);

INSERT INTO Products (ID, Name, Description, Cost) VALUES
('B001', 'TrailRunner Hiking Boots', 'Durable, waterproof hiking boots, sizes 6-13.', 89.95),
('B002', 'Summit Backpack 30L', 'Lightweight 30L pack with hydration sleeve.', 59.50),
('B003', 'Alpine Tent 2P', 'Two-person 3-season tent, quick-pitch.', 129.00),
('B004', 'ThermaSleep Sleeping Bag', 'Rated to 20°F, compressible stuff sack included.', 69.99),
('B005', 'AllWeather Jacket', 'Windproof and water-resistant shell jacket.', 99.00);