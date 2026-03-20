const express = require('express');
const router = express.Router();
const { uploadImage, handleMulterError } = require('../controllers/uploadController');
const { authenticate, authorizeRole } = require('../middleware/auth');

router.use(authenticate);

router.post('/image', authorizeRole('OWNER', 'ADMIN'), uploadImage, handleMulterError);

module.exports = router;
