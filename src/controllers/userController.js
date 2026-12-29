import User from "../models/user.model.js"
export const createUser = async (req, res) => {
    try {
        let user = await User.create({ ...req.body })
        let userData = user.toObject()
        delete userData.password
        return res.status(201).json({
            status: "success",
            data: {
                message: "User Created Successfully",
                user: userData
            }
        })
    } catch (e) {
        return res.status(400).json({
            status: "error",
            message: e.message
        })
    }
}
export const getUsers = async (req, res) => {
    try {
        let users = await User.find()
        return res.status(200).json({
            status: "success",
            result: users.length,
            data: {
                users
            }
        })
    } catch (e) {
        return res.status(500).json({
            status: "error",
            message: e.message
        })
    }
}