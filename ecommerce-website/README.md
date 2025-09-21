# Ecommerce Website

## Overview
This project is an ecommerce website that allows users to browse products, add them to their cart, and manage a wishlist. The application is built using Node.js and Express for the backend, with a simple frontend using HTML, CSS, and JavaScript.

## Features
- User registration and login
- Product browsing
- Add products to cart
- Wishlist management

## Project Structure
```
ecommerce-website
├── public
│   ├── css
│   │   └── styles.css
│   ├── js
│   │   └── scripts.js
│   └── index.html
├── src
│   ├── controllers
│   │   ├── productController.js
│   │   └── userController.js
│   ├── models
│   │   ├── productModel.js
│   │   └── userModel.js
│   ├── routes
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   └── app.js
├── package.json
├── .gitignore
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd ecommerce-website
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
5. Open your browser and go to `http://localhost:3000` to view the application.

## Usage
- Register a new account or log in to an existing account.
- Browse through the available products.
- Add products to your cart or wishlist for later purchase.

## Technologies Used
- Node.js
- Express
- HTML
- CSS
- JavaScript

## Contributing
Feel free to submit issues or pull requests for improvements or bug fixes.