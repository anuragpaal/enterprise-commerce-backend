const jwt = require('jsonwebtoken');

const { errorResponse } = require('../utils/response');

const authenticate = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return errorResponse(res, 401, 'Token not found');
    }

    const token = authHeader.split(' ')[1];

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

        return errorResponse(res, 401, 'Invalid token');

    }

};

module.exports = authenticate;