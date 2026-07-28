const userService = require('../services/user.service');

const {
    successResponse,
    errorResponse
} = require('../utils/response');

exports.getAll = (req, res) =>
    successResponse(res, 'Users fetched', userService.getAll());

exports.getById = (req, res) => {

    const user = userService.getById(req.params.id);

    if (!user)
        return errorResponse(res, 404, 'User not found');

    return successResponse(res, 'User fetched', user);

};

exports.create = (req, res) =>
    successResponse(res, 'User created', userService.create(req.body));

exports.update = (req, res) => {

    const user = userService.update(req.params.id, req.body);

    if (!user)
        return errorResponse(res, 404, 'User not found');

    return successResponse(res, 'User updated', user);

};

exports.remove = (req, res) => {

    const user = userService.remove(req.params.id);

    if (!user)
        return errorResponse(res, 404, 'User not found');

    return successResponse(res, 'User deleted');

};