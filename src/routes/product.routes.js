const express = require('express');

const router = express.Router();

const authenticate = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

const productController = require('../controllers/product.controller');

router.get(
    '/',
    authenticate,
    productController.getAll
);

router.get(
    '/:id',
    authenticate,
    productController.getById
);

router.post(
    '/',
    authenticate,
    authorize('Admin', 'Manager'),
    productController.create
);

router.put(
    '/:id',
    authenticate,
    authorize('Admin', 'Manager'),
    productController.update
);

router.delete(
    '/:id',
    authenticate,
    authorize('Admin'),
    productController.remove
);

module.exports = router;