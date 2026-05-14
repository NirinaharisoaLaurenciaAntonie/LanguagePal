const express = require('express');
const app = express();

const db = require('./models');
const authRoutes = require('./routes/authRoutes');

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/lecons', require('./routes/lecons'));
app.use('/api/questions', require('./routes/questions'));
app.use('/api/languages', require('./routes/languages'));

const PORT = 3000;

db.sequelize.authenticate()
  .then(() => {
    console.log('Connexion PostgreSQL réussie');

    app.listen(PORT, () => {
      console.log(`Serveur lancé sur le port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erreur connexion DB :', err);
  });

