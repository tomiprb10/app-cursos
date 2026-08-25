import { ModelUsuario } from '../models/relaciones.js';

export const obtenerTodos = () => {
  return ModelUsuario.findAll();
};