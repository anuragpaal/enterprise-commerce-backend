const express = require('express');

const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
require('dotenv').config();
const authRoutes = require('./routes/auth.routes');
const profileRoutes = require('./routes/profile.routes');
const productRoutes = require('./routes/product.routes');
const categoryRoutes = require('./routes/category.routes');
const userRoutes = require('./routes/user.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const uploadRoutes = require('./routes/upload.routes');
const logger = require('./middleware/logger.middleware');
const notFound = require('./middleware/notFound.middleware');
const errorHandler = require('./middleware/error.middleware');

const app = express();


app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(cors());

app.use(helmet());

app.use(morgan('dev'));

app.use('/api/auth', authRoutes);

app.use('/api/profile', profileRoutes);

app.use('/api/products', productRoutes);

app.use('/api/categories', categoryRoutes);

app.use('/api/users', userRoutes);

app.use('/api/dashboard', dashboardRoutes);

app.use('/api/upload', uploadRoutes);

app.use(logger);

app.use(notFound);

app.use(errorHandler);

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Enterprise Commerce API Running'
    });
});

module.exports = app;