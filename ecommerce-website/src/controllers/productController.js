class ProductController {
    constructor(productModel) {
        this.productModel = productModel;
    }

    getAllProducts(req, res) {
        const products = this.productModel.getAll();
        res.json(products);
    }

    getProductById(req, res) {
        const productId = req.params.id;
        const product = this.productModel.getById(productId);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    }

    addProduct(req, res) {
        const newProduct = req.body;
        this.productModel.add(newProduct);
        res.status(201).json(newProduct);
    }

    addToWishlist(req, res) {
        const userId = req.params.userId;
        const productId = req.body.productId;
        const result = this.productModel.addToWishlist(userId, productId);
        if (result) {
            res.status(200).json({ message: 'Product added to wishlist' });
        } else {
            res.status(400).json({ message: 'Unable to add product to wishlist' });
        }
    }
}

export default ProductController;