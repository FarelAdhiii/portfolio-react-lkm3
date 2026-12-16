import {
  DataTypes,
  Model,
  InferAttributes,
  InferCreationAttributes,
  CreationOptional,
} from 'sequelize';
import { sequelize } from './db';

export class Tech extends Model<
  InferAttributes<Tech>,
  InferCreationAttributes<Tech>
> {
  declare id: CreationOptional<number>;
  declare name: string;
}

Tech.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: true,
      unique: true,
    },
  },
  {
    sequelize,
    modelName: 'Tech',
    tableName: 'tech',
    underscored: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);