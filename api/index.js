

import "dotenv/config"
import connectDB from "../src/config/DB.connection.js"
import app from "../src/app.js"
import jsend from "../src/utils/jsend.js"

const handler = async (req, res) => {
    try {
        await connectDB()
        return app(req, res)
    } catch (e) {
        return jsend.error(res, 500, "Internal Server Error")
    }
}

export default handler 