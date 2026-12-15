'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface) {
    const hash = await bcrypt.hash('admin123', 10);
    await queryInterface.bulkInsert('Users', [{
      name: 'Aji',
      email: 'aji@mail.com',
      password_hash: hash,
      createdAt: new Date(),
      updatedAt: new Date()
    }]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};