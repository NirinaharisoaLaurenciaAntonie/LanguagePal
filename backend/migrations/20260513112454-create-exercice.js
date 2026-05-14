'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Exercices', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
            leconId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Lecons',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      // leconId: {
      //   type: Sequelize.INTEGER
      // },
      titre: {
        type: Sequelize.STRING
      },
      difficulte: {
        type: Sequelize.INTEGER
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Exercices');
  }
};