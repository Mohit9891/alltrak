const express = require('express');
const router = express.Router();
const { addCompany, getCompanies } = require('../controllers/companyController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/add', authMiddleware, addCompany);
router.get('/list', authMiddleware, getCompanies);

module.exports = router;