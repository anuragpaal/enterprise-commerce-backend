const { successResponse } = require('../utils/response');

const getProfile = (req, res) => {

    return successResponse(res, 'Profile fetched successfully', req.user);

};

module.exports = {
    getProfile
};