import * as usuarioRepository from '../repositories/UsuarioRepository.js';

export const listarUsuarios = () => {
  return usuarioRepository.obtenerTodos();
};