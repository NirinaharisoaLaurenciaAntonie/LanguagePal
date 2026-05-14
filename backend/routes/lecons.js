const express = require('express');
const router = express.Router();
const leconController = require('../controllers/leconController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, leconController.getAllLecons);
router.get('/:id', authMiddleware, leconController.getLeconById);

module.exports = router;