import * as usuarioService from '../services/UsuarioService.js';

export const getUsuarios = (req, res) => {
  usuarioService.listarUsuarios()
    .then((usuarios) => {
      res.status(200).json(usuarios);
    })
    .catch((error) => {
      res.status(500).json({ error: error.message });
    });
};