const lineas = {
  A: [
    { codigo: 10, nombre: 'Niquía' },
    { codigo: 20, nombre: 'Bello' },
    { codigo: 30, nombre: 'Caribe' },
    { codigo: 35, nombre: 'Universidad' },
    { codigo: 40, nombre: 'Hospital' },
    { codigo: 45, nombre: 'Parque Berrío' },
    { codigo: 50, nombre: 'San Antonio' },
    { codigo: 60, nombre: 'Exposiciones' },
    { codigo: 65, nombre: 'Industriales' },
    { codigo: 70, nombre: 'Poblado' },
    { codigo: 80, nombre: 'Itagüí' },
    { codigo: 90, nombre: 'La Estrella' },
  ],
  B: [
    { codigo: 50, nombre: 'San Antonio' },
    { codigo: 52, nombre: 'Cisneros' },
    { codigo: 54, nombre: 'Suramericana' },
    { codigo: 56, nombre: 'Estadio' },
    { codigo: 58, nombre: 'Floresta' },
    { codigo: 59, nombre: 'San Javier' },
  ],
  K: [
    { codigo: 30, nombre: 'Caribe' },
    { codigo: 25, nombre: 'Acevedo' },
    { codigo: 27, nombre: 'Andalucía' },
    { codigo: 29, nombre: 'Santo Domingo' },
  ],
  T: [
    { codigo: 40, nombre: 'Hospital' },
    { codigo: 56, nombre: 'Estadio' },
    { codigo: 65, nombre: 'Industriales' },
  ],
};

const estaciones = [...new Map(Object.values(lineas).flat().map((estacion) => [estacion.codigo, estacion])).values()]
  .sort((a, b) => a.codigo - b.codigo);

module.exports = { lineas, estaciones };
