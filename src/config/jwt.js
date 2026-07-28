module.exports = {

    accessToken: {
        expiresIn: '15m'
    },

    refreshToken: {
        expiresIn: '7d'
    },

    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }

};