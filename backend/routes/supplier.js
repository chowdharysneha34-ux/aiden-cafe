const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');
const { authenticate, authorizeRole } = require('../middleware/auth');

router.use(authenticate); // All routes require authentication

router.get('/', supplierController.getSuppliers);
router.post('/', authorizeRole('OWNER', 'ADMIN'), supplierController.createSupplier);
router.put('/:id', authorizeRole('OWNER', 'ADMIN'), supplierController.updateSupplier);
router.delete('/:id', authorizeRole('OWNER', 'ADMIN'), supplierController.deleteSupplier);

module.exports = router;
