const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    // Maka ny token avy amin'ny header Authorization
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: "Tsy nahazo alalana. Tsy misy token." });
    }
    
    const token = authHeader.split(' ')[1];
    
    // Hamarino ny token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Apetraho ao amin'ny req ny id mpampiasa
    req.userId = decoded.id;
    req.userEmail = decoded.email;
    
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tsy mandeha na lany daty" });
  }
};