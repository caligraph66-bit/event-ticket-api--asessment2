const productsService = require("../services/productsService");

const getAllProducts = async (req, res) => {
    try {
        const products = await productsService.getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to get products",
            error: error.message
        });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await productsService.getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to get product",
            error: error.message
        });
    }
};

const createProduct = async (req, res) => {
    try {
        console.log("REQUEST BODY:", req.body);

        const body = req.body || {};

        const name = body.name;
        const description = body.description;
        const price = body.price;
        const category_id = body.category_id;

        if (!name || price === undefined || !category_id) {
            return res.status(400).json({
                message: "name, price and category_id are required",
                received: body
            });
        }

        const product = await productsService.createProduct(
            name,
            description,
            price,
            category_id
        );

        res.status(201).json(product);

    } catch (error) {
        console.error("CREATE PRODUCT ERROR:", error);

        res.status(500).json({
            message: "Failed to create product",
            error: error.message
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const body = req.body || {};

        const product = await productsService.updateProduct(
            req.params.id,
            body.name,
            body.description,
            body.price,
            body.category_id
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to update product",
            error: error.message
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await productsService.deleteProduct(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Failed to delete product",
            error: error.message
        });
    }
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};