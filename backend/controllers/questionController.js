const db = require('../models');

// Mametraka valin'ny mpampiasa
exports.submitAnswer = async (req, res) => {
  const { questionId, reponseId } = req.body;
  const userId = req.userId; // avy amin'ny auth middleware
  
  try {
    // Hita ny fanontaniana sy ny valiny marina
    const question = await db.Question.findByPk(questionId, {
      include: [{ model: db.Reponse }]
    });
    
    if (!question) {
      return res.status(404).json({ error: "Fanontaniana tsy hita" });
    }
    
    // Hamarino raha marina ny valiny
    const selectedReponse = await db.Reponse.findByPk(reponseId);
    const isCorrect = selectedReponse && selectedReponse.est_correct === true;
    
    // Tehirizina ao amin'ny progression
    const progression = await db.Progression.create({
      user_id: userId,
      question_id: questionId,
      est_correct: isCorrect,
      date_tentative: new Date(),
      reponse_donnee: reponseId
    });
    
    // Raha marina, averina ny valiny
    res.json({
      correct: isCorrect,
      feedback: isCorrect ? "✔️ Tena tsara! Vitanao ny fanontaniana." : "❌ Miala tsiny fa diso. Andramo indray!",
      bonne_reponse: isCorrect ? null : question.Reponses.find(r => r.est_correct === true)?.texte
    });
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Maka ny fivoaran'ny mpampiasa ho an'ny lesona iray
exports.getProgressForLecon = async (req, res) => {
  const { leconId } = req.params;
  const userId = req.userId;
  
  try {
    // Hita ny question rehetra ao amin'ny lesona
    const questions = await db.Question.findAll({
      where: { lecon_id: leconId },
      attributes: ['id']
    });
    
    const questionIds = questions.map(q => q.id);
    
    // Hita ny valin'ny mpampiasa
    const userAnswers = await db.Progression.findAll({
      where: {
        user_id: userId,
        question_id: questionIds
      }
    });
    
    const total = questionIds.length;
    const repondu = userAnswers.length;
    const correct = userAnswers.filter(a => a.est_correct === true).length;
    const score = total > 0 ? (correct / total) * 100 : 0;
    
    res.json({
      lecon_id: parseInt(leconId),
      total_questions: total,
      questions_repondues: repondu,
      reponses_correctes: correct,
      score: Math.round(score),
      est_termine: repondu === total
    });
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};