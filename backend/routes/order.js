const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.get('/', orderController.getTenantOrders);
router.put('/:id/status', orderController.updateOrderStatus);
router.put('/:id/payment', orderController.updateOrderPayment);

module.exports = router;
