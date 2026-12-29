const jsend = {
    success(res, data, statusCode = 200) {
        return res.status(statusCode).json({
            status: "success",
            data
        })
    },
    fail(res, data, statusCode = 400) {
        return res.status(statusCode).json({
            status: "fail",
            data
        })
    },
    error(res, statusCode = 500, message) {
        return res.status(statusCode).json({
            status: "error",
            message
        })
    },

}
export default jsend