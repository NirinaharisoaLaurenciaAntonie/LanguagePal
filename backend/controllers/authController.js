const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { User } = require('../models');

exports.register = async (req, res) => {

  try {

    const { nom, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      nom,
      email,
      password: hashedPassword
    });

    res.status(201).json(user);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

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
