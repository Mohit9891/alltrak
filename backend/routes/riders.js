const express = require('express');
const router = express.Router();
const { addRider, getRiders, getRiderById, updateRider , deleteRider } = require('../controllers/riderController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/add', authMiddleware, addRider);
router.get('/list', authMiddleware, getRiders);
router.get('/:id', authMiddleware, getRiderById);
router.put('/:id', authMiddleware, updateRider);
router.delete('/:id', authMiddleware, deleteRider);

module.exports = router;