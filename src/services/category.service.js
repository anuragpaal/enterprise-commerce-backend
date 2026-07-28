const categories = require('../data/categories.json');

const getAll = () => categories;

const getById = (id) => {
    return categories.find(category => category.id === Number(id));
};

const create = (body) => {
    const category = {
        id: categories.length + 1,
        ...body
    };

    categories.push(category);

    return category;
};

const update = (id, body) => {

    const index = categories.findIndex(category => category.id === Number(id));

    if (index === -1) return null;

    categories[index] = {
        ...categories[index],
        ...body
    };

    return categories[index];
};

const remove = (id) => {

    const index = categories.findIndex(category => category.id === Number(id));

    if (index === -1) return null;

    return categories.splice(index, 1)[0];

};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};