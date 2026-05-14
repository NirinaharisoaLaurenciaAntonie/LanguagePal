'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Reponse extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Reponse.belongsTo(models.Question, {
  foreignKey: 'questionId'
});
    }
  }
  Reponse.init({
    questionId: DataTypes.INTEGER,
    texte: DataTypes.STRING,
    isCorrect: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'Reponse',
  });

  
  return Reponse;
};