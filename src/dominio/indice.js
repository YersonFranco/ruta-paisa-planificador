const { ArbolBusqueda } = require('../estructuras/ArbolBusqueda');
const { estacionesPorInsercion } = require('./ordenInsercion');

function construirIndice(estaciones = estacionesPorInsercion) {
  const indice = new ArbolBusqueda();
  for (const estacion of estaciones) indice.insertar(estacion.codigo, estacion);
  return indice;
}

function reporte() {
  const indice = construirIndice();
  console.log('Búsquedas por código:');
  for (const codigo of [50, 59, 10, 40, 33]) console.log(codigo, indice.buscar(codigo));
  console.log('Mínimo:', indice.minimo());
  console.log('Máximo:', indice.maximo());
  console.log('Zona norte (10–30):', indice.rango(10, 30));
  const ordenado = construirIndice([...estacionesPorInsercion].sort((a, b) => a.codigo - b.codigo));
  console.log('BST cargado en orden ascendente:', {
    altura: ordenado.altura(),
    comparacionesSanJavier: ordenado.buscar(59).comparaciones,
    comparacionesLaEstrella: ordenado.buscar(90).comparaciones,
  });
  const listado = [];
  indice.inorden((estacion) => listado.push(estacion));
  console.log('Listado por código:', listado);
}

if (require.main === module) reporte();

module.exports = { construirIndice, reporte };
