import ModelUsuario from './ModelUsuario.js';
import ModelCurso from './ModelCurso.js';
import ModelMatricula from './ModelMatricula.js';

ModelUsuario.belongsToMany(ModelCurso, {
  through: ModelMatricula,
  foreignKey: 'usuario_id'
});

ModelCurso.belongsToMany(ModelUsuario, {
  through: ModelMatricula,
  foreignKey: 'curso_id'
});

export { ModelUsuario, ModelCurso, ModelMatricula };