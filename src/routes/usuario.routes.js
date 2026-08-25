import { Router } from 'express';
import * as usuarioController from '../controllers/UsuarioController.js';

const router = Router();

router.get('/', usuarioController.getUsuarios);

export default router;