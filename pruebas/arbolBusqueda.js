const assert = require('node:assert/strict');
const { ArbolBusqueda } = require('../src/estructuras/ArbolBusqueda');
const { estacionesPorInsercion } = require('../src/dominio/ordenInsercion');

const arbol = new ArbolBusqueda();
for (const estacion of estacionesPorInsercion) assert.equal(arbol.insertar(estacion.codigo, estacion), true);
assert.equal(arbol.raiz.codigo, 50);
assert.equal(arbol.buscar(50).comparaciones, 1);
assert.equal(arbol.buscar(59).comparaciones, 7);
assert.equal(arbol.buscar(59).estacion.nombre, 'San Javier');
assert.deepEqual(arbol.buscar(33), { estacion: null, comparaciones: 4 });
assert.equal(arbol.insertar(50, { nombre: 'duplicada' }), false);
assert.equal(arbol.buscar(50).estacion.nombre, 'San Antonio');
console.log('MiniReto 2: BST, 20 estaciones, San Antonio en 1 comparación, San Javier en 7: OK');
