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
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  },
  {
    sequelize,
    tableName: 'tech',
    timestamps: false,
  }
);