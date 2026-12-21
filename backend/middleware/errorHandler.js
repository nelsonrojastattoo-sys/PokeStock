function errorHandler(error, req, res, next) {

  // Errores de validación de Mongoose
  if (error.name === 'ValidationError') {

    const errores = Object.values(error.errors)
      .map(detalle => detalle.message);

    return res.status(400).json({
      mensaje: 'Los datos enviados no son válidos.',
      errores
    });
  }

  // Identificador inválido de MongoDB
  if (error.name === 'CastError') {

    return res.status(400).json({
      mensaje: 'El identificador proporcionado no es válido.'
    });
  }

  // Registro duplicado
  if (error.code === 11000) {

    return res.status(400).json({
      mensaje: 'Ya existe un registro con ese identificador.'
    });
  }

  // JSON inválido
  if (
    error instanceof SyntaxError &&
    error.status === 400 &&
    'body' in error
  ) {

    return res.status(400).json({
      mensaje: 'El formato JSON enviado no es válido.'
    });
  }

  // Errores HTTP controlados
  if (
    Number.isInteger(error.status) &&
    error.status >= 400 &&
    error.status < 500
  ) {

    return res.status(error.status).json({
      mensaje: error.message || 'Solicitud incorrecta.'
    });
  }

  // Registrar el error internamente
  console.error('Error interno:', error);

  // No revelar información interna al cliente
  return res.status(500).json({
    mensaje: 'Ocurrió un error interno en el servidor.'
  });
}

module.exports = errorHandler;