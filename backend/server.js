require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { checkMySQLConnection } = require('./config/mysql');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('E-Commerce API is running...'));

// Relational MySQL health & schema summary endpoint
app.get('/api/mysql/status', async (req, res) => {
  const status = await checkMySQLConnection();
  res.json({
    ...status,
    schemaFile: 'backend/schema.sql',
    tables: ['users', 'products', 'orders', 'order_items'],
    relationships: [
      'orders.user_id -> users.id (1:N)',
      'order_items.order_id -> orders.id (1:N)',
      'order_items.product_id -> products.id (N:1)'
    ]
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));