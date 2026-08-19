'use strict';
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const managerId = process.env.MANAGER_ID;
    const managerName = process.env.MANAGER_NAME || '이랑';
    const managerRole = process.env.MANAGER_ROLE || 'doctor';
    const managerPhone = process.env.MANAGER_PHONE;

    await queryInterface.bulkInsert('managers', [
      {
        uuid: uuidv4(),
        id: managerId,
        name: managerName,
        role: managerRole,
        phone: managerPhone,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },
};
