class Product {
    constructor(id, name, price, description) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
    }

    static getAllProducts() {
        // Logic to retrieve all products from the database
    }

    static getProductById(id) {
        // Logic to retrieve a product by its ID from the database
    }

    static addProduct(product) {
        // Logic to add a new product to the database
    }

    static addToWishlist(userId, productId) {
        // Logic to add a product to a user's wishlist
    }
}

export default Product;