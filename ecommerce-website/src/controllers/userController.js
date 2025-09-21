class UserController {
    constructor(userModel) {
        this.userModel = userModel;
    }

    registerUser(req, res) {
        const { username, password } = req.body;
        const newUser = this.userModel.createUser(username, password);
        res.status(201).json({ message: 'User registered successfully', user: newUser });
    }

    loginUser(req, res) {
        const { username, password } = req.body;
        const user = this.userModel.authenticateUser(username, password);
        if (user) {
            res.status(200).json({ message: 'Login successful', user });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    }

    getUserWishlist(req, res) {
        const userId = req.params.id;
        const wishlist = this.userModel.getWishlist(userId);
        res.status(200).json({ wishlist });
    }
}

export default UserController;