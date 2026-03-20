const express = require('express');
const router = express.Router();
const inventoryItemController = require('../controllers/inventoryItemController');
const { authenticate, authorizeRole } = require('../middleware/auth');

router.use(authenticate);

router.get('/', inventoryItemController.getInventoryItems);
router.post('/', authorizeRole('OWNER', 'ADMIN'), inventoryItemController.createInventoryItem);
router.put('/:id', authorizeRole('OWNER', 'ADMIN'), inventoryItemController.updateInventoryItem);
router.delete('/:id', authorizeRole('OWNER', 'ADMIN'), inventoryItemController.deleteInventoryItem);

// specific endpoint for adjusting stock
router.post('/:id/adjust', authorizeRole('OWNER', 'ADMIN', 'STAFF'), inventoryItemController.adjustStock);

module.exports = router;
