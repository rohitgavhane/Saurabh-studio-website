const express = require('express');
const router = express.Router();
const { sendContactEmail } = require('../controllers/contactControllers'); // Adjust path as needed

// @route   POST /api/contact
// @desc    Send contact form email
// @access  Public
router.post('/', sendContactEmail);

module.exports = router;