const { estaciones } = require('./estaciones');

const codigos = [50, 30, 70, 20, 40, 60, 80, 10, 25, 35, 45, 52, 56, 65, 90, 27, 29, 54, 58, 59];
const porCodigo = new Map(estaciones.map((estacion) => [estacion.codigo, estacion]));
const estacionesPorInsercion = codigos.map((codigo) => porCodigo.get(codigo));

module.exports = { codigos, estacionesPorInsercion };
