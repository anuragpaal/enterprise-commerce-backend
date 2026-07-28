const bcrypt = require('bcrypt');

const users = require('../data/users.json');

const login = async (email,password)=>{

    const user = users.find(u=>u.email===email);

    if(!user) return null;

    const matched = await bcrypt.compare(
        password,
        user.password
    );

    if(!matched) return null;

    return user;

};

module.exports={
    login
};