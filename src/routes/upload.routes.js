const express = require('express');

const router = express.Router();

const upload = require('../config/multer');

router.post('/', upload.single('image'), (req, res) => {

    res.json({

        success: true,

        message: 'Image uploaded',

        file: req.file

    });

});

module.exports = router;