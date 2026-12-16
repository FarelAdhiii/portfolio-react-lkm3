'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Project extends Model {
    static associate(models) {
      if (models.User) {
        Project.belongsTo(models.User, {
          foreignKey: 'user_id',
          onDelete: 'CASCADE',
        });
      }
      if (models.Tech) {
        Project.belongsToMany(models.Tech, {
          through: 'project_tech',
          foreignKey: 'project_id',
          otherKey: 'tech_id',
        });
      }
    }
  }

  Project.init(
    {
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(150),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
      },
      status: {
        type: DataTypes.STRING(50),
        allowNull: true,
        defaultValue: 'Completed',
      },
      image: {
        type: DataTypes.STRING(255),
      },
      github_url: {
        type: DataTypes.STRING(255),
      },
      demo_url: {
        type: DataTypes.STRING(255),
      },
    },
    {
      sequelize,
      modelName: 'Project',
      tableName: 'projects',
      underscored: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return Project;
};