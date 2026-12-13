const productsModel = require("../models/productsModel");

const getAllProducts = async () => {
    return await productsModel.getAllProducts();
};

const getProductById = async (id) => {
    return await productsModel.getProductById(id);
};

const createProduct = async (name, description, price, category_id) => {
    return await productsModel.createProduct(
        name,
        description,
        price,
        category_id
    );
};

const updateProduct = async (
    id,
    name,
    description,
    price,
    category_id
) => {
    return await productsModel.updateProduct(
        id,
        name,
        description,
        price,
        category_id
    );
};

const deleteProduct = async (id) => {
    return await productsModel.deleteProduct(id);
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};