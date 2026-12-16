import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const dbName = process.env.DB_NAME || process.env.MYSQLDATABASE || 'portofolio_react';
const dbUser = process.env.DB_USER || process.env.MYSQLUSER || 'root';
const dbPassword = process.env.DB_PASSWORD ?? process.env.MYSQLPASSWORD ?? '';
const dbHost = process.env.DB_HOST || process.env.MYSQLHOST || '127.0.0.1';
const dbPort = Number(process.env.DB_PORT || process.env.MYSQLPORT || 3306);

export const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
  host: dbHost,
  port: dbPort,
  dialect: 'mysql',
  logging: false,
});
