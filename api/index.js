import connectDB from "../src/config/DB.connection.js"
import app from "../src/app.js"
import jsend from "../src/utils/jsend.js"

const handler = async (req, res) => {
    try {
        await connectDB()
        return app(req, res)
    } catch (e) {
        console.error("Handler Error:", e)
        return res.status(500).json({
            status: "error",
            message: "Internal Server Error",
            debugError: e.message
        })
    }
}

export default handler