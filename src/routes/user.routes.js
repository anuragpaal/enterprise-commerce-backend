const express = require('express');

const router = express.Router();

const authenticate = require('../middleware/auth.middleware');

const authorize = require('../middleware/role.middleware');

const controller = require('../controllers/user.controller');

router.use(authenticate);

router.get('/', authorize('Admin'), controller.getAll);

router.get('/:id', authorize('Admin'), controller.getById);

router.post('/', authorize('Admin'), controller.create);

router.put('/:id', authorize('Admin'), controller.update);

router.delete('/:id', authorize('Admin'), controller.remove);

module.exports = router;