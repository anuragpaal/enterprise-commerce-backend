const dashboardService = require('../services/dashboard.service');

const { successResponse } = require('../utils/response');

exports.getDashboard = (req, res) => {

    return successResponse(
        res,
        'Dashboard fetched successfully',
        dashboardService.getDashboard()
    );

};