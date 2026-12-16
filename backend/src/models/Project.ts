import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
  BelongsToManySetAssociationsMixin,
  NonAttribute,
} from 'sequelize';
import { sequelize } from './db';
import type { Tech } from './Tech';

export class Project extends Model<
  InferAttributes<Project>,
  InferCreationAttributes<Project>
> {
  declare id: CreationOptional<number>;
  declare user_id: number;
  declare title: string;
  declare description: string | null;
  declare status: CreationOptional<string | null>;
  declare image: string | null;
  declare github_url: string | null;
  declare demo_url: string | null;
  declare created_at: CreationOptional<Date>;
  declare updated_at: CreationOptional<Date>;

  declare techs?: NonAttribute<Tech[]>;
  declare setTechs: BelongsToManySetAssociationsMixin<Tech, number>;
}

Project.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING(150), allowNull: false },
    description: DataTypes.TEXT,
    status: { type: DataTypes.STRING(50), allowNull: true, defaultValue: 'Completed' },
    image: DataTypes.STRING(255),
    github_url: DataTypes.STRING(255),
    demo_url: DataTypes.STRING(255),
    created_at: DataTypes.DATE,
    updated_at: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: 'projects',
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);