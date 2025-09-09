import express from 'express';
import cors from 'cors';
import connectDB from './db/connection.js';
import authRoutes from './routes/auth.js';
import categoryRoutes from './routes/category.js';
import supplierRoutes from './routes/supplier.js';  
import ProductRoutes from './routes/products.js';  
import UserRoutes from './routes/user.js';
import OrderRoutes from './routes/order.js'
import DashBoardRoutes from './routes/dashboard.js'
const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/auth',authRoutes)
app.use('/api/categories',categoryRoutes);
app.use('/api/supplier', supplierRoutes);
app.use('/api/products', ProductRoutes);
app.use('/api/users', UserRoutes);
app.use('/api/orders',OrderRoutes);
app.use('/api/dashboard',DashBoardRoutes)
app.listen(process.env.PORT, () => {
    connectDB();
    console.log(`Server is running on http://localhost:${process.env.PORT}`)
});