const db = require("../db.json");

const getAllProducts = async () => {
    return db.products;
};

const getProductById = async (id) => {
    return db.products.find(p => p.id == id);
};

const createProduct = async (name, description, price, category_id) => {
    const product = {
        id: db.products.length + 1,
        name: name,
        description: description,
        price: price,
        category_id: category_id
    };
    db.products.push(product);
    return product;
};

const updateProduct = async (
    id,
    name,
    description,
    price,
    category_id
) => {
    const product = db.products.find(p => p.id == id);
    if (product) {
        product.name = name;
        product.description = description;
        product.price = price;
        product.category_id = category_id;
    }
    return product;
};

const deleteProduct = async (id) => {
    const index = db.products.findIndex(p => p.id == id);
    if (index === -1) {
        return null;
    }
    return db.products.splice(index, 1)[0];
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};