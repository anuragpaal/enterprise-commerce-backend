const categoryService = require('../services/category.service');

const {
    successResponse,
    errorResponse
} = require('../utils/response');

exports.getAll = (req, res) => {
    return successResponse(res, 'Categories fetched', categoryService.getAll());
};

exports.getById = (req, res) => {

    const category = categoryService.getById(req.params.id);

    if (!category) {
        return errorResponse(res, 404, 'Category not found');
    }

    return successResponse(res, 'Category fetched', category);
};

exports.create = (req, res) => {
    return successResponse(
        res,
        'Category created',
        categoryService.create(req.body)
    );
};

exports.update = (req, res) => {

    const category = categoryService.update(req.params.id, req.body);

    if (!category) {
        return errorResponse(res, 404, 'Category not found');
    }

    return successResponse(res, 'Category updated', category);

};

exports.remove = (req, res) => {

    const category = categoryService.remove(req.params.id);

    if (!category) {
        return errorResponse(res, 404, 'Category not found');
    }

    return successResponse(res, 'Category deleted');

};