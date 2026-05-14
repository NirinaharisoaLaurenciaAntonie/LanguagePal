const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/submit', authMiddleware, questionController.submitAnswer);

module.exports = router;