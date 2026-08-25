import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(
  'cursos_db', // Nombre de tu base de datos en MySQL
  'root',      // Usuario
  '',          // Contraseña (escribe la tuya si tienes una)
  {
    host: 'localhost',
    dialect: 'mysql',
    logging: false
  }
);

export default sequelize;