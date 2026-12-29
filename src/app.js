import express from "express"
import userRoutes from "./Routes/userRouter.js"
import productRoutes from "./Routes/productRouter.js"
import authRoutes from "./Routes/authRouter.js"
import helmet from "helmet"
import jsend from "./utils/jsend.js"

let app = express()
app.use(helmet())
app.use(express.json())

app.get("/", (req, res) => {
    res.status(200).json({ status: "ok", message: "E-commerce API is running" })
})
app.use("/api/users", userRoutes)
app.use("/api/products", productRoutes)
app.use("/api/auth", authRoutes)
app.use((req, res) => {
    return jsend.fail(res, { message: "Api Not Found" }, 404)
})
export default app


