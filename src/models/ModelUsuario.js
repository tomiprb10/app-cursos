import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ModelUsuario = sequelize.define('Usuario', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true }
}, { timestamps: false });

export default ModelUsuario;