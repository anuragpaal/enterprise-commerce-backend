const users = require('../data/users.json');
const products = require('../data/products.json');
const categories = require('../data/categories.json');

const getDashboard = () => {

    return {

        totalUsers: users.length,

        totalProducts: products.length,

        totalCategories: categories.length,

        activeProducts: products.filter(p => p.status === 'Active').length,

        inactiveProducts: products.filter(p => p.status === 'Inactive').length,

        recentProducts: products.slice(-5),

        recentUsers: users.slice(-5)

    };

};

module.exports = {
    getDashboard
};