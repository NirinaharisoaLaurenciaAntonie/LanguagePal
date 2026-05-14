'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Exercice extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Exercice.belongsTo(models.Lecon, {
        foreignKey: 'leconId'
      });

      Exercice.hasMany(models.Question, {
        foreignKey: 'exerciceId'
      });
    }
  }
  Exercice.init({
    leconId: DataTypes.INTEGER,
    titre: DataTypes.STRING,
    difficulte: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Exercice',
  });

  
  return Exercice;
};