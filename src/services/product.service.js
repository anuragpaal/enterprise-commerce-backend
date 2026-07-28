const products = require('../data/products.json');

const getAll = (query) => {

    let result = [...products];

    // Search
    if (query.search) {
        result = result.filter(product =>
            product.name.toLowerCase().includes(query.search.toLowerCase())
        );
    }

    // Filter
    if (query.status) {
        result = result.filter(product =>
            product.status.toLowerCase() === query.status.toLowerCase()
        );
    }

    if (query.categoryId) {
        result = result.filter(product =>
            product.categoryId === Number(query.categoryId)
        );
    }

    // Sort
    if (query.sortBy) {

        const order = query.order === 'desc' ? -1 : 1;

        result.sort((a, b) => {

            if (a[query.sortBy] > b[query.sortBy]) return order;

            if (a[query.sortBy] < b[query.sortBy]) return -order;

            return 0;

        });

    }

    // Pagination
    const page = Number(query.page) || 1;

    const limit = Number(query.limit) || 5;

    const start = (page - 1) * limit;

    const end = start + limit;

    return {
        total: result.length,
        page,
        limit,
        products: result.slice(start, end)
    };

};

const getById = (id) => {
    return products.find(product => product.id === Number(id));
};

const create = (body) => {

    const product = {
        id: products.length + 1,
        ...body
    };

    products.push(product);

    return product;

};

const update = (id, body) => {

    const index = products.findIndex(product => product.id === Number(id));

    if (index === -1) return null;

    products[index] = {
        ...products[index],
        ...body
    };

    return products[index];

};

const remove = (id) => {

    const index = products.findIndex(product => product.id === Number(id));

    if (index === -1) return null;

    const deleted = products[index];

    products.splice(index, 1);

    return deleted;

};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};