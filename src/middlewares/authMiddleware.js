import User from "../models/user.model.js";
import jsend from "../utils/jsend.js"
import jwt from 'jsonwebtoken';

let secretKey = "p4B4OYnrhzAo3G0vSyEQEGIqgl6G7W94fnvPcty62YJ"

export const protect = async (req, res, next) => {
    try {
        let authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith("Bearer"))
            return jsend.fail(res, { message: "Invalid Token" }, 401)
        let token = authHeader.split(" ")[1]
        const decoded = jwt.verify(token, secretKey)
        const user = await User.findById(decoded.id)
        if (!user || !user.isActive)
            return jsend.fail(res, { message: "user not found or inActive" }, 401)
        req.user = user
        next()
    } catch (e) {
        return jsend.fail(res, { message: "User Not Found or inActive" }, 401)
    }
}