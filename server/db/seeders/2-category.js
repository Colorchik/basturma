'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      'categories',
      [
        {
          name: 'Говядина',
          image_url:
            'https://fruitsparadise.ru/wp-content/uploads/2020/11/%D0%B1%D0%B0%D1%81%D1%82%D1%83%D1%80%D0%BC%D0%B0.jpg',
          meat_type: 'Говядина',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Курица',
          image_url:
            'https://menunedeli.ru/wp-content/uploads/2023/08/Bastruma_recept_iz_kurinoy_grudki_19_500x350-1200x800.jpg',
            meat_type: 'Курица',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Конина',
          image_url:
            'https://nau54.ru/_sh/13/1381.jpg',
          meat_type: 'Конина',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Баранина',
          image_url:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaiEz7N2Biamup0RSBzRBt6CitPkJNTddA_g&s',
          meat_type: 'Баранина',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  },
};