const mongoose = require('mongoose');

async function conectarMongoDB() {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error(
        'No se ha configurado MONGODB_URI en el archivo .env.'
      );
    }

    await mongoose.connect(uri);

    console.log('MongoDB conectado correctamente');

  } catch (error) {
    console.error(
      'Error al conectar con MongoDB:',
      error.message
    );

    throw error;
  }
}

module.exports = conectarMongoDB;