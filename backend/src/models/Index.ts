import { sequelize as db } from './db';
import { User } from './User';
import { Project } from './Project';
import { Tech } from './Tech';
import { Message } from './Message';

User.hasMany(Project, {
  foreignKey: 'user_id',
  onDelete: 'CASCADE',
});

Project.belongsTo(User, {
  foreignKey: 'user_id',
  onDelete: 'CASCADE',
});

Project.belongsToMany(Tech, {
  through: 'project_tech',
  foreignKey: 'project_id',
  otherKey: 'tech_id',
  as: 'techs',
});

Tech.belongsToMany(Project, {
  through: 'project_tech',
  foreignKey: 'tech_id',
  otherKey: 'project_id',
  as: 'projects',
});

export { db, User, Project, Tech, Message };