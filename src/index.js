import express from 'express';
import sequelize from './config/database.js';
import './models/relaciones.js';
import { ModelUsuario, ModelCurso } from './models/relaciones.js';

const app = express();
app.use(express.json());
const PORT = 3000;

sequelize.authenticate()
  .then(() => {
    // Sincroniza y recrea las tablas (elimina y vuelve a crear)
    return sequelize.sync({ force: true });
  })
  .then(() => {
    let usuarioTest;
    // Crea un usuario de prueba
    return ModelUsuario.create({ nombre: 'Juan Perez', email: 'juan@test.com' })
      .then((nuevoUsuario) => {
        usuarioTest = nuevoUsuario;
        // Crea un curso de prueba
        return ModelCurso.create({ 
          titulo: 'Node.js desde cero', 
          descripcion: 'Curso backend' 
        });
      })
      .then((nuevoCurso) => {
        // Asocia el usuario al curso (crea el registro en Matriculas)
        return usuarioTest.addCurso(nuevoCurso);
      });
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error al conectar o sincronizar la BD:', error);
  });