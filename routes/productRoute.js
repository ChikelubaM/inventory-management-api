const express = require('express');
const productRouter = express.Router();
const productController = require('../controllers/productController');


// Middlewares
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

// 1. Make sure all users are logged in
productRouter.use(protect)

// 2. GET: Any logged-in user can see products
productRouter.get('/products', productController.getProducts);
productRouter.get('/products/:id', productController.getProduct);

// 3. POST: Only 'admin' or 'storekeeper' can add new products
productRouter.post('/products', authorizeRoles('admin', 'storekeeper'),productController.createProduct);

// 4. PUT: Salespeople can update stock when they sell, Admins can fix errors
productRouter.put('/products/:id', authorizeRoles('admin', 'salesperson'),productController.updateProduct);

// 5. DELETE: ONLY the admin can delete a record
productRouter.delete('/products/:id', authorizeRoles('admin'),productController.deleteProduct);

module.exports = productRouter;