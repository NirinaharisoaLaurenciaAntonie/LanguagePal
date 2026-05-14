const express = require('express');
const router = express.Router();
const languageController = require('../controllers/languageController');
const authMiddleware = require('../middleware/authMiddleware');

// GET /api/languages - maka lisitry ny fiteny rehetra
router.get('/', authMiddleware, languageController.getAllLanguages);

// GET /api/languages/:id - maka fiteny iray miaraka amin'ny lesona ao
router.get('/:id', authMiddleware, languageController.getLanguageById);

// Raha te hampiasa ny create/update/delete ianao (ho an'ny admin)
// router.post('/', authMiddleware, languageController.createLanguage);
// router.put('/:id', authMiddleware, languageController.updateLanguage);
// router.delete('/:id', authMiddleware, languageController.deleteLanguage);

module.exports = router;