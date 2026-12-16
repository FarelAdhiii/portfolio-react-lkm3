'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    // 1. Ensure a user exists for user_id = 1
    const [existingUsers] = await queryInterface.sequelize.query(
      'SELECT id FROM users WHERE id = 1 LIMIT 1'
    );

    let ownerId = existingUsers[0]?.id;

    if (!ownerId) {
      await queryInterface.bulkInsert('users', [
        {
          id: 1,
          name: 'Muhammad Farel Adhitya',
          email: 'farel@example.com',
          // Replace with a real bcrypt hash if logging in with this account
          password_hash: '$2b$10$Y5Q7YZdF/op2rwrCN/PoHuxcpCMclHgV5l7vwLmL.kfzpbfZ/NMEm',
          created_at: now,
          updated_at: now,
        },
      ]);
      ownerId = 1;
    }

    // 2. Seed tech tags into `tech` table (idempotent)
    const techNames = [
      'React',
      'TypeScript',
      'CSS',
      'Axum',
      'Rust',
      'Roblox',
      'Lua',
    ];

    for (const name of techNames) {
      await queryInterface.sequelize.query(
        'INSERT IGNORE INTO tech (name) VALUES (:name)',
        { replacements: { name } }
      );
    }

    const [techRows] = await queryInterface.sequelize.query(
      'SELECT id, name FROM tech WHERE name IN (:names)',
      { replacements: { names: techNames } }
    );

    const techIdByName = new Map(techRows.map((row) => [row.name, row.id]));

    // 3. Seed the 3 portfolio projects into `projects`
    const seedProjects = [
      {
        user_id: ownerId,
        title: 'Proyek resepsi hotel',
        description:
          'Sebuah proyek web yang menampilkan sistem reservasi dan manajemen hotel.',
        status: 'In Progress',
        image: '/image/hotel.png',
        github_url: '#',
        demo_url: '#',
        techs: ['React', 'TypeScript', 'CSS'],
      },
      {
        user_id: ownerId,
        title: 'Proyek kalkulator Axum',
        description:
          'Sebuah kalkulator sederhana yang dikembangkan menggunakan bahasa Rust dan framework Axum.',
        status: 'In Progress',
        image: '/image/axum.png',
        github_url: 'https://github.com/osc4rmk/axum-simplecalculator',
        demo_url: 'https://axum-calculator-production.up.railway.app',
        techs: ['Axum', 'Rust'],
      },
      {
        user_id: ownerId,
        title: 'Proyek game Roblox (The Escape)',
        description:
          'Proyek game milik teman yang saya membantu memprogram.',
        status: 'In Progress',
        image: '/image/roblox.png',
        github_url:
          'https://www.roblox.com/games/93093762407942/Title-Unavailable',
        demo_url:
          'https://www.roblox.com/games/93093762407942/Title-Unavailable',
        techs: ['Roblox', 'Lua'],
      },
    ];

    for (const item of seedProjects) {
      const [existingProjects] = await queryInterface.sequelize.query(
        'SELECT id FROM projects WHERE title = :title LIMIT 1',
        { replacements: { title: item.title } }
      );

      let projectId = existingProjects[0]?.id;

      if (!projectId) {
        await queryInterface.bulkInsert('projects', [
          {
            user_id: item.user_id,
            title: item.title,
            description: item.description,
            status: item.status ?? 'Completed',
            image: item.image,
            github_url: item.github_url,
            demo_url: item.demo_url,
            created_at: now,
            updated_at: now,
          },
        ]);

        const [insertedRows] = await queryInterface.sequelize.query(
          'SELECT id FROM projects WHERE title = :title ORDER BY id DESC LIMIT 1',
          { replacements: { title: item.title } }
        );
        projectId = insertedRows[0]?.id;
      }

      if (projectId) {
        for (const techName of item.techs) {
          const techId = techIdByName.get(techName);
          if (techId) {
            await queryInterface.sequelize.query(
              'INSERT IGNORE INTO project_tech (project_id, tech_id) VALUES (:projectId, :techId)',
              { replacements: { projectId, techId } }
            );
          }
        }
      }
    }
  },

  async down(queryInterface) {
    const titles = [
      'Proyek resepsi hotel',
      'Proyek kalkulator Axum',
      'Proyek game Roblox (The Escape)',
    ];

    const [projects] = await queryInterface.sequelize.query(
      'SELECT id FROM projects WHERE title IN (:titles)',
      { replacements: { titles } }
    );

    const projectIds = projects.map((p) => p.id);

    if (projectIds.length > 0) {
      await queryInterface.sequelize.query(
        'DELETE FROM project_tech WHERE project_id IN (:projectIds)',
        { replacements: { projectIds } }
      );
      await queryInterface.sequelize.query(
        'DELETE FROM projects WHERE id IN (:projectIds)',
        { replacements: { projectIds } }
      );
    }

    await queryInterface.sequelize.query(
      'DELETE FROM tech WHERE name IN (:names)',
      {
        replacements: {
          names: ['React', 'TypeScript', 'CSS', 'Axum', 'Rust', 'Roblox', 'Lua'],
        },
      }
    );
  },
};