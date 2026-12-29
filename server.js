import "dotenv/config"
import app from "./src/app.js"
import connectDB from "./src/config/DB.connection.js"
const port = process.env.PORT || 5000
const startServer = async () => {
    try {
        // 1- DB Connection
        await connectDB()
        //  2- start server
        app.listen(port, () => console.log(`server running at ${port}`))
    } catch (e) {
        console.log("Start Server Error", e.message)
    }
}

startServer()