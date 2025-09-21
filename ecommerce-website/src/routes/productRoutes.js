const express = require('express');
const ProductController = require('../controllers/productController');

const router = express.Router();
const productController = new ProductController();

function setProductRoutes(app) {
    router.get('/products', productController.getAllProducts.bind(productController));
    router.get('/products/:id', productController.getProductById.bind(productController));
    router.post('/products', productController.addProduct.bind(productController));
    router.post('/wishlist', productController.addToWishlist.bind(productController));

    app.use('/api', router);
}

module.exports = setProductRoutes;