import jsend from "../utils/jsend.js"

export const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role))
            return jsend.fail(res, { message: "You don't have permession to do this action" }, 403)
        next()
    }

}