require('dotenv').config();

const app = require('./app');
const conectarMongoDB = require('./config/db');

const PORT = process.env.PORT || 3001;

async function iniciarServidor() {
  try {
    await conectarMongoDB();

    app.listen(PORT, () => {
      console.log(
        `Servidor PokéStock iniciado en el puerto ${PORT}`
      );
    });
  } catch (error) {
    console.error(
      'No se pudo iniciar el servidor PokéStock:',
      error.message
    );

    process.exit(1);
  }
}

iniciarServidor();