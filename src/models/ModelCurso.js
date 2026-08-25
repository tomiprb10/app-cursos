import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const ModelCurso = sequelize.define('Curso', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titulo: { type: DataTypes.STRING, allowNull: false },
  descripcion: { type: DataTypes.TEXT }
}, { timestamps: false });

export default ModelCurso;