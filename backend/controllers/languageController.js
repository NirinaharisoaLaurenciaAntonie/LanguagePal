const db = require('../models');

// Maka lisitry ny fiteny rehetra
exports.getAllLanguages = async (req, res) => {
  try {
    const languages = await db.Language.findAll({
      attributes: ['id', 'nom', 'code'], // ampio 'flag' raha misy
      order: [['nom', 'ASC']]
    });
    
    res.json(languages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Maka fiteny iray miaraka amin'ny lesona ao aminy
exports.getLanguageById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const language = await db.Language.findByPk(id, {
      include: [
        {
          model: db.Lecon,
          attributes: ['id', 'titre', 'ordre', 'niveau'],
          order: [['ordre', 'ASC']]
        }
      ]
    });
    
    if (!language) {
      return res.status(404).json({ error: "Tsy hita ny fiteny" });
    }
    
    res.json(language);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mamorona fiteny vaovao (ho an'ny admin)
exports.createLanguage = async (req, res) => {
  try {
    const { nom, code } = req.body;
    
    const language = await db.Language.create({
      nom,
      code
    });
    
    res.status(201).json(language);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Manova fiteny (ho an'ny admin)
exports.updateLanguage = async (req, res) => {
  try {
    const { id } = req.params;
    const { nom, code } = req.body;
    
    const language = await db.Language.findByPk(id);
    if (!language) {
      return res.status(404).json({ error: "Tsy hita ny fiteny" });
    }
    
    await language.update({ nom, code });
    res.json(language);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mamafa fiteny (ho an'ny admin)
exports.deleteLanguage = async (req, res) => {
  try {
    const { id } = req.params;
    const language = await db.Language.findByPk(id);
    
    if (!language) {
      return res.status(404).json({ error: "Tsy hita ny fiteny" });
    }
    
    await language.destroy();
    res.json({ message: "Fiteny voafafa soa aman-tsara" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};