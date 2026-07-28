const express = require('express');

const router = express.Router();

const authenticate = require('../middleware/auth.middleware');

const profileController = require('../controllers/profile.controller');

router.get('/', authenticate, profileController.getProfile);

module.exports = router;