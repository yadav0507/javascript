const express = require('express');
const UserController = require('../controllers/userController');

const router = express.Router();
const userController = new UserController();

const setUserRoutes = (app) => {
    router.post('/register', userController.registerUser);
    router.post('/login', userController.loginUser);
    router.get('/wishlist', userController.getUserWishlist);

    app.use('/api/users', router);
};

module.exports = setUserRoutes;