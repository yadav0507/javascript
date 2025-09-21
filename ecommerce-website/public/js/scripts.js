// This file contains the JavaScript code for handling user interactions, such as adding products to the cart and wishlist, and managing user accounts.

document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.getElementById('products');
    const wishlistContainer = document.getElementById('wishlist');
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    // Function to render products
    function renderProducts(products) {
        productsContainer.innerHTML = '';
        products.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.classList.add('product');
            productDiv.innerHTML = `
                <h2>${product.name}</h2>
                <p>${product.description}</p>
                <p>Price: $${product.price}</p>
                <button class="add-to-wishlist" data-id="${product.id}">Add to Wishlist</button>
            `;
            productsContainer.appendChild(productDiv);
        });
    }

    // Function to render wishlist
    function renderWishlist() {
        wishlistContainer.innerHTML = '';
        wishlist.forEach(productId => {
            const productDiv = document.createElement('div');
            productDiv.classList.add('wishlist-item');
            productDiv.innerHTML = `
                <p>Product ID: ${productId}</p>
                <button class="remove-from-wishlist" data-id="${productId}">Remove</button>
            `;
            wishlistContainer.appendChild(productDiv);
        });
    }

    // Event listener for adding to wishlist
    productsContainer.addEventListener('click', (event) => {
        if (event.target.classList.contains('add-to-wishlist')) {
            const productId = event.target.getAttribute('data-id');
            if (!wishlist.includes(productId)) {
                wishlist.push(productId);
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
                renderWishlist();
            }
        }
    });

    // Event listener for removing from wishlist
    wishlistContainer.addEventListener('click', (event) => {
        if (event.target.classList.contains('remove-from-wishlist')) {
            const productId = event.target.getAttribute('data-id');
            const index = wishlist.indexOf(productId);
            if (index > -1) {
                wishlist.splice(index, 1);
                localStorage.setItem('wishlist', JSON.stringify(wishlist));
                renderWishlist();
            }
        }
    });

    // Initial render
    renderProducts([
        { id: '1', name: 'Product 1', description: 'Description for product 1', price: 10 },
        { id: '2', name: 'Product 2', description: 'Description for product 2', price: 20 },
        { id: '3', name: 'Product 3', description: 'Description for product 3', price: 30 },
    ]);
    renderWishlist();
});