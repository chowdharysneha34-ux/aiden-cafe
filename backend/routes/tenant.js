const express = require('express');
const router = express.Router();
const { createTenant, getTenantBySlug } = require('../controllers/tenantController');
const { authenticate } = require('../middleware/auth');

// Public route to get tenant by slug (for public menu)
router.get('/:slug', getTenantBySlug);

// Protected routes (require authentication)
router.post('/', authenticate, createTenant);

module.exports = router;