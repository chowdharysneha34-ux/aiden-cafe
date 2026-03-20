const express = require('express');
const router = express.Router();
const { 
  createSection, 
  getSectionsByCategory, 
  updateSection, 
  deleteSection 
} = require('../controllers/sectionController');
const { authenticate, authorizeRole } = require('../middleware/auth');
const { validate, sectionRules } = require('../middleware/validate');

router.use(authenticate);

router.get('/category/:categoryId', getSectionsByCategory);
router.post('/', authorizeRole('OWNER', 'ADMIN'), sectionRules.create, validate, createSection);
router.put('/:id', authorizeRole('OWNER', 'ADMIN'), sectionRules.update, validate, updateSection);
router.delete('/:id', authorizeRole('OWNER', 'ADMIN'), deleteSection);

module.exports = router;