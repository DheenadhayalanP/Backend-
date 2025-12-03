const Express = require('express')
const UserModel = require('../models/RegisterSchema')

const isAuth = async (req, res, next) => {
    try {
        if (!req.session.user) {
            return res.send({ success: false, message: "Please Login and try again" })
        }

        const fetchUser = await UserModel.findOne({ email: req.session.user.email })

        if (!fetchUser) {
            return res.send({ success: false, message: "User Not Found" })

        }

        next()

    }
    catch (err) {
        console.log("Error in Fetching the session", err)
    }
}

module.exports = isAuth
