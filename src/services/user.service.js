const users = require('../data/users.json');

const getAll = () => users;

const getById = id =>
    users.find(user => user.id === Number(id));

const create = body => {

    const user = {
        id: users.length + 1,
        ...body
    };

    users.push(user);

    return user;

};

const update = (id, body) => {

    const index = users.findIndex(user => user.id === Number(id));

    if (index === -1) return null;

    users[index] = {
        ...users[index],
        ...body
    };

    return users[index];

};

const remove = id => {

    const index = users.findIndex(user => user.id === Number(id));

    if (index === -1) return null;

    return users.splice(index, 1)[0];

};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};