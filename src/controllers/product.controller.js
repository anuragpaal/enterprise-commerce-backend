const productService = require('../services/product.service');

const {
    successResponse,
    errorResponse
} = require('../utils/response');

const getAll = (req, res) => {

    const products = productService.getAll(req.query);

    return successResponse(
        res,
        'Products fetched successfully',
        products
    );

};

const getById = (req, res) => {

    const product = productService.getById(req.params.id);

    if (!product) {
        return errorResponse(res, 404, 'Product not found');
    }

    return successResponse(
        res,
        'Product fetched successfully',
        product
    );

};

const create = (req, res) => {

    const product = productService.create(req.body);

    return successResponse(
        res,
        'Product created successfully',
        product
    );

};

const update = (req, res) => {

    const product = productService.update(
        req.params.id,
        req.body
    );

    if (!product) {
        return errorResponse(res, 404, 'Product not found');
    }

    return successResponse(
        res,
        'Product updated successfully',
        product
    );

};

const remove = (req, res) => {

    const product = productService.remove(req.params.id);

    if (!product) {
        return errorResponse(res, 404, 'Product not found');
    }

    return successResponse(
        res,
        'Product deleted successfully'
    );

};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};