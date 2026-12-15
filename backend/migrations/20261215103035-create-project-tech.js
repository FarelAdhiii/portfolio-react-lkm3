'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('project_tech', {
      project_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'projects',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      tech_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'tech',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
    });

    await queryInterface.addConstraint('project_tech', {
      fields: ['project_id', 'tech_id'],
      type: 'primary key',
      name: 'pk_project_tech',
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('project_tech');
  },
};