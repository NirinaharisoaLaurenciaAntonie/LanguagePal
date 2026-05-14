const db = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

// Fisoratana anarana (register)
exports.register = async (req, res) => {
  try {
    const { nom, email, password } = req.body;
    
    // Hamarino raha efa misy ny email
    const existingUser = await db.User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: "Efa misy ny email" });
    }
    
    // Afenina ny password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Mamorona mpampiasa vaovao
    const user = await db.User.create({
      nom,
      email,
      password: hashedPassword
    });
    
    // Mamorona profile ho an'ny mpampiasa (raha ilaina)
    await db.Profile.create({
      user_id: user.id
    });
    
    res.status(201).json({
      id: user.id,
      nom: user.nom,
      email: user.email,
      message: "Fisoratana anarana nahomby"
    });
    
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Hiditra (login)
exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.status(404).json({
        message: 'Utilisateur introuvable'
      });
    }

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      return res.status(401).json({
        message: 'Mot de passe incorrect'
      });
    }

    const token = jwt.sign(
      {
        id: user.id
      },
      'SECRET_KEY',
      {
        expiresIn: '1d'
      }
    );

    res.json({
      token,
      user: {
        id: user.id,
        nom: user.nom,
        email: user.email
      }
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// Maka ny momba ny mpampiasa (profile)
exports.getProfile = async (req, res) => {
  try {
    const userId = req.userId; // avy amin'ny auth middleware
    
    const user = await db.User.findByPk(userId, {
      include: [{ model: db.Profile }],
      attributes: { exclude: ['password'] }
    });
    
    if (!user) {
      return res.status(404).json({ error: "Tsy hita ny mpampiasa" });
    }
    
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};