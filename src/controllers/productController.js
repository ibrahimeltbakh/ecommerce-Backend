import Product from "../models/product.model.js"

export const createProduct = async (req, res) => {
    try {
        let product = await Product.create({ ...req.body })
        return res.status(201).json({
            status: "success",
            data: {
                message: "Product Created Successfully",
                product
            }
        })
    } catch (e) {
        return res.status(400).json({
            status: "error",
            message: e.message
        })
    }
}
export const getProducts = async (req, res) => {
    try {
        let products = await Product.find().select("title description price stock category -_id")
        return res.status(200).json({
            status: "success",
            result: products.length,
            data: {
                products
            }
        })
    } catch (e) {
        return res.status(500).json({
            status: "error",
            message: e.message
        })
    }
}
export const getProduct = async (req, res) => {
    try {
        let product = await Product.findById(req.params.id).select("title description price stock category -_id")
        if (!product)
            return res.status(404).json({
                status: "fail",
                data: {
                    message: "Product Not Found"
                }
            })
        return res.status(200).json({
            status: "success",
            data: {
                product
            }
        })
    } catch (e) {
        return res.status(500).json({
            status: "error",
            message: e.message
        })
    }

}
export const updateProduct = async (req, res) => {
    try {
        let product = await Product.findByIdAndUpdate(req.params.id, { ...req.body },
            {
                runValidators: true,
                returnDocument: "after"
            }
        )
        if (!product)
            return res.status(404).json({
                status: "fail",
                data: {
                    message: "Product Not Found"
                }
            })
        return res.status(200).json({
            status: "success",
            data: {
                message: "Product Updated Successfully",
                product
            }
        })
    } catch (e) {
        return res.status(500).json({
            status: "error",
            message: e.message
        })
    }
}
export const deleteProduct = async (req, res) => {
    try {
        let product = await Product.findByIdAndDelete(req.params.id)
        if (!product)
            return res.status(404).json({
                status: "fail",
                data: {
                    message: "Product Not Found"
                }
            })
        return res.status(200).json({
            status: "success",
            data: {
                message: "Product Deleted Successfully",
                product
            }
        })
    } catch (e) {
        return res.status(500).json({
            status: "error",
            message: e.message
        })
    }


}




