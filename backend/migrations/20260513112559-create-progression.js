'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Progressions', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userId: {
  type: Sequelize.INTEGER,
  references: {
    model: 'Users',
    key: 'id'
  }
},

exerciceId: {
  type: Sequelize.INTEGER,
  references: {
    model: 'Exercices',
    key: 'id'
  }
},
      // userId: {
      //   type: Sequelize.INTEGER
      // },
      // exerciceId: {
      //   type: Sequelize.INTEGER
      // },
      score: {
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
    await queryInterface.dropTable('Progressions');
  }
};