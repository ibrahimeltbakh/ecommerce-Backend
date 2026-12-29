import mongoose from "mongoose"

let cached = globalThis._mongooseCache
if (!cached) {
    cached = globalThis._mongooseCache = { conn: null, promise: null }
}

const connectDB = async () => {
    const uri = process.env.MONGO_URI
    if (!uri) {
        throw new Error("MONGO_URI is not defined in environment variables")
    }

    if (cached.conn) {
        return cached.conn
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(uri).then((mongooseInstance) => {
            console.log("DB Connected Successfully")
            return mongooseInstance
        })
    }

    cached.conn = await cached.promise
    return cached.conn
}

export default connectDB