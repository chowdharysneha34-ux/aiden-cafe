const { body, validationResult } = require('express-validator');

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      message: 'Validation failed', 
      errors: errors.array().map(e => ({ field: e.path, message: e.msg }))
    });
  }
  next();
};

// ─── Category Validations ────────────────────────────
const categoryRules = {
  create: [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 100 }).withMessage('Name must be 100 characters or less'),
    body('display_order')
      .optional()
      .isInt({ min: 0 }).withMessage('Display order must be a non-negative integer'),
  ],
  update: [
    body('name')
      .optional()
      .trim()
      .notEmpty().withMessage('Name cannot be empty')
      .isLength({ max: 100 }).withMessage('Name must be 100 characters or less'),
    body('display_order')
      .optional()
      .isInt({ min: 0 }).withMessage('Display order must be a non-negative integer'),
    body('is_active')
      .optional()
      .isBoolean().withMessage('is_active must be a boolean'),
  ],
};

// ─── Section Validations ─────────────────────────────
const sectionRules = {
  create: [
    body('category_id')
      .notEmpty().withMessage('Category ID is required')
      .isUUID().withMessage('Category ID must be a valid UUID'),
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 100 }).withMessage('Name must be 100 characters or less'),
    body('display_order')
      .optional()
      .isInt({ min: 0 }).withMessage('Display order must be a non-negative integer'),
  ],
  update: [
    body('name')
      .optional()
      .trim()
      .notEmpty().withMessage('Name cannot be empty')
      .isLength({ max: 100 }).withMessage('Name must be 100 characters or less'),
    body('display_order')
      .optional()
      .isInt({ min: 0 }).withMessage('Display order must be a non-negative integer'),
    body('is_active')
      .optional()
      .isBoolean().withMessage('is_active must be a boolean'),
  ],
};

// ─── Menu Item Validations ───────────────────────────
const menuItemRules = {
  create: [
    body('category_id')
      .notEmpty().withMessage('Category ID is required')
      .isUUID().withMessage('Category ID must be a valid UUID'),
    body('section_id')
      .optional({ values: 'null' })
      .isUUID().withMessage('Section ID must be a valid UUID'),
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 150 }).withMessage('Name must be 150 characters or less'),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 500 }).withMessage('Description must be 500 characters or less'),
    body('price')
      .notEmpty().withMessage('Price is required')
      .isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
    body('image_url')
      .optional()
      .isString().withMessage('Image URL must be a string'),
    body('is_available')
      .optional()
      .isBoolean().withMessage('is_available must be a boolean'),
    body('display_order')
      .optional()
      .isInt({ min: 0 }).withMessage('Display order must be a non-negative integer'),
    body('tag_ids')
      .optional()
      .isArray().withMessage('tag_ids must be an array'),
    body('tag_ids.*')
      .optional()
      .isUUID().withMessage('Each tag_id must be a valid UUID'),
  ],
  update: [
    body('name')
      .optional()
      .trim()
      .notEmpty().withMessage('Name cannot be empty')
      .isLength({ max: 150 }).withMessage('Name must be 150 characters or less'),
    body('description')
      .optional()
      .trim()
      .isLength({ max: 500 }).withMessage('Description must be 500 characters or less'),
    body('price')
      .optional()
      .isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
    body('image_url')
      .optional()
      .isString().withMessage('Image URL must be a string'),
    body('is_available')
      .optional()
      .isBoolean().withMessage('is_available must be a boolean'),
    body('display_order')
      .optional()
      .isInt({ min: 0 }).withMessage('Display order must be a non-negative integer'),
    body('section_id')
      .optional({ values: 'null' })
      .isUUID().withMessage('Section ID must be a valid UUID'),
    body('tag_ids')
      .optional()
      .isArray().withMessage('tag_ids must be an array'),
    body('tag_ids.*')
      .optional()
      .isUUID().withMessage('Each tag_id must be a valid UUID'),
  ],
};

// ─── Tag Validations ─────────────────────────────────
const tagRules = {
  create: [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 50 }).withMessage('Name must be 50 characters or less'),
    body('color')
      .optional()
      .matches(/^#[0-9a-fA-F]{6}$/).withMessage('Color must be a valid hex color (e.g. #667eea)'),
  ],
  update: [
    body('name')
      .optional()
      .trim()
      .notEmpty().withMessage('Name cannot be empty')
      .isLength({ max: 50 }).withMessage('Name must be 50 characters or less'),
    body('color')
      .optional()
      .matches(/^#[0-9a-fA-F]{6}$/).withMessage('Color must be a valid hex color (e.g. #667eea)'),
  ],
};

module.exports = {
  validate,
  categoryRules,
  sectionRules,
  menuItemRules,
  tagRules,
};
