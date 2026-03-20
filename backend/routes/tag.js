const express = require('express');
const router = express.Router();
const { createTag, getTenantTags, updateTag, deleteTag } = require('../controllers/tagController');
const { authenticate, authorizeRole } = require('../middleware/auth');
const { validate, tagRules } = require('../middleware/validate');

router.use(authenticate);

router.get('/', getTenantTags);
router.post('/', authorizeRole('OWNER', 'ADMIN'), tagRules.create, validate, createTag);
router.put('/:id', authorizeRole('OWNER', 'ADMIN'), tagRules.update, validate, updateTag);
router.delete('/:id', authorizeRole('OWNER', 'ADMIN'), deleteTag);

module.exports = router;
