class User {
    constructor(id, username, password) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.wishlist = [];
    }

    addToWishlist(product) {
        this.wishlist.push(product);
    }

    getWishlist() {
        return this.wishlist;
    }

    // Additional methods for user management can be added here
}

export default User;