function validacionesDuplicadas(validaciones) {
  const vistas = new Set();
  const duplicadas = [];
  for (const validacion of validaciones) {
    const clave = JSON.stringify([
      validacion.tarjeta,
      validacion.estacion,
      validacion.hora,
    ]);
    if (vistas.has(clave)) duplicadas.push(validacion);
    else vistas.add(clave);
  }
  return duplicadas;
}

function montoACorregir(validaciones) {
  return validacionesDuplicadas(validaciones)
    .reduce((total, validacion) => total + validacion.valor, 0);
}

const ejemploPDF = [
  { tarjeta: 'T-101', estacion: 50, hora: '07:02', valor: 3000 },
  { tarjeta: 'T-205', estacion: 30, hora: '07:02', valor: 3000 },
  { tarjeta: 'T-101', estacion: 50, hora: '07:02', valor: 3000 },
  { tarjeta: 'T-330', estacion: 56, hora: '07:05', valor: 3000 },
  { tarjeta: 'T-205', estacion: 30, hora: '07:09', valor: 3000 },
  { tarjeta: 'T-412', estacion: 10, hora: '07:10', valor: 3000 },
  { tarjeta: 'T-330', estacion: 56, hora: '07:05', valor: 3000 },
  { tarjeta: 'T-101', estacion: 60, hora: '07:31', valor: 3000 },
];

module.exports = { validacionesDuplicadas, montoACorregir, ejemploPDF };
