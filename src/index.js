import express from 'express';
import sequelize from './config/database.js';
import './models/relaciones.js';
import usuarioRoutes from './routes/usuario.routes.js';

const app = express();
app.use(express.json());

app.use('/api/usuarios', usuarioRoutes);

const PORT = 3000;

sequelize.authenticate()
  .then(() => {
    return sequelize.sync();
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error(error);
  });