const express = require('express');

const router = express.Router();

const authenticate = require('../middleware/auth.middleware');
const authorize = require('../middleware/role.middleware');

const controller = require('../controllers/category.controller');

router.get('/', authenticate, controller.getAll);

router.get('/:id', authenticate, controller.getById);

router.post('/', authenticate, authorize('Admin'), controller.create);

router.put('/:id', authenticate, authorize('Admin'), controller.update);

router.delete('/:id', authenticate, authorize('Admin'), controller.remove);

module.exports = router;