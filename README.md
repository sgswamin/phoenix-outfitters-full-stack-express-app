# Phoenix Outfitters Web App

## Overview
Phoenix Outfitters is a simplified e-commerce web application built as part of the Full Stack Developer Program assignment. Users can browse products, select items for purchase, and see a real-time total including tax and shipping. Orders are stored in a MySQL database.

This project demonstrates full-stack skills using **HTML, CSS, JavaScript, Node.js (Express), and MySQL**.

---

## Features
- **Home Page**
  - Displays business name, logo, and brief description.
  - Navigation links to Contact Us and Products pages.

- **Contact Us Page**
  - Shows business contact information including phone, email, address, and social media links.

- **Products Page**
  - Lists all products with description, price, and selectable checkboxes.
  - Calculates subtotal, tax (7%), and shipping (1%) dynamically.
  - Sends selected products to server for order processing.

- **Checkout**
  - Stores orders in MySQL `Orders` and `OrderItems` tables.
  - Returns order confirmation with total cost and order ID.

---

## Technology Stack
- **Front-end:** HTML, CSS, JavaScript  
- **Back-end:** Node.js, Express.js  
- **Database:** MySQL (via XAMPP or Workbench)  
- **Dependencies:**  
  - express  
  - mysql  

---

## Database Setup

1. **Start MySQL** using XAMPP.
2. Create database:

```sql
CREATE DATABASE IF NOT EXISTS phoenix_outfitters;
USE phoenix_outfitters;
