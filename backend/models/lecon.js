'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Lecon extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Lecon.belongsTo(models.Langue, {
  foreignKey: 'langueId'
});

Lecon.hasMany(models.Exercice, {
  foreignKey: 'leconId'
});
    }
  }
  Lecon.init({
    langueId: DataTypes.INTEGER,
    titre: DataTypes.STRING,
    contenu: DataTypes.TEXT,
    niveau: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Lecon',
  });

  
  return Lecon;
};