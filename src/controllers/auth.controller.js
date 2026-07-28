const authService = require('../services/auth.service');
const jwtConfig=require('../config/jwt');

const { successResponse, errorResponse } = require('../utils/response');

const bcrypt = require('bcrypt');
const users = require('../data/users.json');


const {
    generateAccessToken,
    generateRefreshToken
} = require('../utils/jwt');

const login = async (req, res) => {

    const { email, password } = req.body;

    const user = await authService.login(email, password);

    if (!user) {
        return errorResponse(res, 401, 'Invalid email or password');
    }

    const accessToken = generateAccessToken(user);

    const refreshToken = generateRefreshToken(user);

   res.cookie(
    'refreshToken',
    refreshToken,
    jwtConfig.cookie
);

    return successResponse(res, 'Login successful', {
        user,
        accessToken
    });

};

const refreshToken = (req, res) => {

    const token = req.cookies.refreshToken;

    if (!token) {
        return errorResponse(res, 401, 'Refresh token not found');
    }

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_REFRESH_SECRET
        );

        const accessToken = generateAccessToken({
            id: decoded.id
        });

        return successResponse(res, 'Access token generated', {
            accessToken
        });

    } catch (error) {

        return errorResponse(res, 401, 'Invalid refresh token');

    }

};

const logout = (req, res) => {

    res.clearCookie('refreshToken');

    return successResponse(res, 'Logout successful');

};

module.exports = {
    login, refreshToken, logout
};