const { Grafo } = require('../estructuras/Grafo');
const { lineas, estaciones } = require('./estaciones');

function crearRed() {
  const grafo = new Grafo();
  for (const estacion of estaciones) grafo.agregarEstacion(estacion.codigo);
  for (const [nombreLinea, paradas] of Object.entries(lineas)) {
    for (let indice = 0; indice < paradas.length - 1; indice += 1) {
      grafo.conectar(paradas[indice].codigo, paradas[indice + 1].codigo, nombreLinea);
    }
  }
  return grafo;
}

function reporteRed() {
  const grafo = crearRed();
  console.log({ estaciones: grafo.numeroEstaciones(), conexiones: grafo.numeroConexiones() });
  console.log('Transbordos:', grafo.transbordos());
  for (const estacion of estaciones) console.log(estacion.codigo, estacion.nombre, grafo.vecinos(estacion.codigo));
}

if (require.main === module) reporteRed();

module.exports = { crearRed, reporteRed };
