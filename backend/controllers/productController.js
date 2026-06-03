const Product = require("../models/productModel");

exports.createProduct = async (req, res) => {
    try {
        const { productName, productPrice, productDescription, productPhoto } = req.body;

        if (!productName || !productPrice || !productDescription || !productPhoto) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields"
            });
        }

        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
exports.getAllProducts = async (req, res) => {

    try {
        const products = await Product.find(); //[{},{}]

        if (!products) {
            return res.status(404).json({
                success: false,
                message: "Products not found!"
            });
        }

        res.status(200).json({
            success: true,
            products
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }

}

exports.editProduct = async (req, res) => {
    res.send("Product updated");
}
exports.deleteProduct = (req, res) => {
    res.send("Product deleted");
}