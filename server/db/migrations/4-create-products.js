'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Products', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      name: {
        type: Sequelize.STRING,
      },
      meat_type: {
        type: Sequelize.STRING,
      },
      image_url: {
        type: Sequelize.TEXT,
      },
      price_per_kg: {
        type: Sequelize.INTEGER
      },
      description: {
        type: Sequelize.STRING
      },
      salesman_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "salesmans",
          key: "id"
        }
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
    await queryInterface.dropTable('Products');
  }
};