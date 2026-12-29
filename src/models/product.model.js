import { model, Schema } from "mongoose";
const produtSchema = new Schema({
    title: {
        type: String,
        required: [true, "Product Title is Required"],
        trim: true,
        minlength: [3, "Title Must be at least 3 characters"],
        maxlength: [15, "Title Must be at most 15 characters"],
    },
    description: {
        type: String,
        trim: true,
        maxlength: [1000, "description Must be at most 1000 characters"],
        default: ""
    },
    category: {
        type: String,
        required: [true, "Product category is Required"],
        trim: true,
        lowercase: true,
        enum: {
            values: ["electronics", "fashion", "home", "books"],
            message: "Invalid Category"
        },
    },
    price: {
        type: Number,
        required: [true, "Product Price is Required"],
        min: [1, "Price Must be at least 1"]
    },
    stock: {
        type: Number,
        required: [true, "Product Stock is Required"],
        min: [0, "Stock cannot be negative value"],
        validate: {
            validator: function (value) {
                return Number.isInteger(value)
            },
            message: "Stock Must be an integer value"
        }
    }
},
    {
        timestamps: true,
        strict: false
    })

const Product = model("product", produtSchema)

export default Product