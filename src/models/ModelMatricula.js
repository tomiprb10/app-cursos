import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ModelMatricula = sequelize.define('Matricula', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  fecha_inscripcion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, { timestamps: false });

export default ModelMatricula;