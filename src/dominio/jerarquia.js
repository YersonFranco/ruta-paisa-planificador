const { NodoArbol } = require('../estructuras/NodoArbol');
const { lineas } = require('./estaciones');

function crearJerarquiaRed() {
  const raiz = new NodoArbol({ nombre: 'Red Ruta Paisa', tipo: 'red' });
  for (const nombreLinea of ['A', 'B', 'K']) {
    const nodoLinea = raiz.agregarHijo(new NodoArbol({ nombre: `Línea ${nombreLinea}`, tipo: 'linea' }));
    for (const estacion of lineas[nombreLinea]) {
      const nodoEstacion = nodoLinea.agregarHijo(new NodoArbol({ ...estacion, tipo: 'estacion' }));
      if (nombreLinea === 'A' && estacion.codigo === 50) {
        nodoEstacion.agregarHijo(new NodoArbol({ nombre: 'Bicicletas públicas', tipo: 'servicio' }));
        nodoEstacion.agregarHijo(new NodoArbol({ nombre: 'Ascensor', tipo: 'servicio' }));
      }
      if (nombreLinea === 'A' && estacion.codigo === 70) {
        nodoEstacion.agregarHijo(new NodoArbol({ nombre: 'Parqueadero', tipo: 'servicio' }));
      }
    }
  }
  return raiz;
}

module.exports = { crearJerarquiaRed };
