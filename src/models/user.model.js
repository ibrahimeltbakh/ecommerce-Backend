import { model, Schema } from "mongoose";
import bcrypt from "bcrypt"
const userSchema = new Schema({
    fullName: {
        type: String,
        required: [true, "FullName is Required"],
        trim: true,
        minlength: [3, "FullName must be more than 3 characters"],
        maxlength: [30, "FullName must be less than 30 characters"]
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "invalid Email"]
    },
    password: {
        type: String,
        required: [true, "password is required"],
        minlength: [8, "password must be at least 8 characters"],
        select: false
    },
    role: {
        type: String,
        enum: {
            values: ["customer", "vendor", "admin"],
            message: "invalid role"
        },
        default: "customer"
    },
    isActive: {
        type: Boolean,
        default: true
    }
},
    {
        timestamps: true
    }
)
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password, 10)
})
userSchema.methods.comparePassword = async function (userPassword) {
    return await bcrypt.compare(userPassword, this.password)
}

const User = model("user", userSchema)

export default User