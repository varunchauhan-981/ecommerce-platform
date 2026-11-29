CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

-- 1. Users Table (Customer / Account Records)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Products Table (Catalog Records)
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(80) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 20,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Orders Table (Relational Foreign Key -> users.id)
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  customer_name VARCHAR(100) NOT NULL,
  shipping_address TEXT NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(40) NOT NULL DEFAULT 'Confirmed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

-- 4. Order Items Table (Many-to-Many Join between orders and products)
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  CONSTRAINT fk_items_order
    FOREIGN KEY (order_id) REFERENCES orders(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_items_product
    FOREIGN KEY (product_id) REFERENCES products(id)
    ON DELETE RESTRICT
);

-- Sample Relational Data
INSERT IGNORE INTO users (id, name, email, password_hash) VALUES
(1, 'Varun Chauhan', 'varun@example.com', 'hashed_demo_password_123');

INSERT IGNORE INTO products (id, name, category, price, stock) VALUES
(1, 'Wireless Noise-Canceling Headphones', 'Electronics', 2999.00, 20),
(2, 'Classic Cotton Hoodie', 'Fashion', 1299.00, 20),
(3, 'Minimalist Desk Lamp', 'Home', 899.00, 20);

INSERT IGNORE INTO orders (id, user_id, customer_name, shipping_address, total_amount, status) VALUES
(1, 1, 'Varun Chauhan', 'Pataudi, Haryana, 122503', 4298.00, 'Confirmed');

INSERT IGNORE INTO order_items (id, order_id, product_id, quantity, unit_price) VALUES
(1, 1, 1, 1, 2999.00),
(2, 1, 2, 1, 1299.00);

-- Sample Relational JOIN Query (Evaluator ke liye)
SELECT
  o.id AS order_id,
  u.name AS customer,
  p.name AS product_name,
  oi.quantity,
  oi.unit_price,
  o.status
FROM orders o
JOIN users u ON o.user_id = u.id
JOIN order_items oi ON o.id = oi.order_id
JOIN products p ON oi.product_id = p.id;