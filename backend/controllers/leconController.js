const db = require('../models');

// Maka lesona rehetra (afaka sivana amin'ny language_id raha tiana)
exports.getAllLecons = async (req, res) => {
  try {
    const { languageId } = req.query; // optional: ?languageId=1
    const where = {};
    if (languageId) where.language_id = languageId;
    
    const lecons = await db.Lecon.findAll({
      where,
      include: [
        { model: db.Language, attributes: ['nom', 'code'] },
        { model: db.Question, limit: 5 } // mampiseho ohatra 5 questions fotsiny
      ],
      order: [['ordre', 'ASC']]
    });
    res.json(lecons);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Maka lesona iray miaraka amin'ny questions sy reponses rehetra
exports.getLeconById = async (req, res) => {
  try {
    const { id } = req.params;
    const lecon = await db.Lecon.findByPk(id, {
      include: [
        { model: db.Language, attributes: ['nom'] },
        {
          model: db.Question,
          include: [
            {
              model: db.Reponse,
              attributes: ['id', 'texte', 'est_correct'] 
              // attention: tsy tokony haseho mivantana ny est_correct!
              // Atao ao amin'ny controller submitAnswer ny fanamarinana
            }
          ],
          order: [['ordre', 'ASC']]
        }
      ]
    });
    
    if (!lecon) return res.status(404).json({ error: "Lesona tsy hita" });
    
    // Afenina ny "est_correct" mba tsy hitan'ny mpampiasa mivantana
    const safeLecon = {
      ...lecon.toJSON(),
      Questions: lecon.Questions.map(q => ({
        ...q.toJSON(),
        Reponses: q.Reponses.map(r => ({
          id: r.id,
          texte: r.texte
          // tsy misy est_correct eto
        }))
      }))
    };
    
    res.json(safeLecon);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};