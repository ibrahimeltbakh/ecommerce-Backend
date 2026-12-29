import jwt from "jsonwebtoken"
import User from "../models/user.model.js"
import jsend from "../utils/jsend.js"
let secretKey = "p4B4OYnrhzAo3G0vSyEQEGIqgl6G7W94fnvPcty62YJ"

const signToken = async (user) => {
    return jwt.sign({ id: user._id, role: user.role }
        , secretKey, { expiresIn: '1d' })
}
export const register = async (req, res) => {
    try {
        let { fullName, email, password } = req.body
        let user = await User.create(
            { fullName, email, password, role: "customer" })
        let token = await signToken(user)
        let userData = user.toObject()
        delete userData.password
        return jsend.success(res, {
            message: "User register Successfully",
            user: userData,
            token
        }, 201)
    } catch (e) {
        return jsend.error(res, 400, e.message)
    }
}
export const login = async (req, res) => {
    try {
        let { email, password } = req.body
        if (!email || !password)
            return jsend.fail(res, { message: "email and password are required" }, 400)

        const user = await User.findOne({ email: email.toLowerCase() }).select("+password")
        if (!user)
            return jsend.fail(res, { message: "User Not Found" }, 404)

        const isMatch = await user.comparePassword(password)
        if (!isMatch)
            return jsend.fail(res, { message: "Invalid Email or Password" }, 401)

        if (!user.isActive)
            return jsend.fail(res, { message: "User is Deactivated" }, 403)
        let token = await signToken(user)
        let userData = user.toObject()
        delete userData.password
        return jsend.success(res, {
            message: "User Logedin Successfully",
            user: userData,
            token
        }, 200)
    } catch (e) {
        return jsend.error(res, 400, e.message)
    }

}