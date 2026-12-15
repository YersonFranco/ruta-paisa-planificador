const assert = require('node:assert/strict');
const { ArbolBusqueda } = require('../src/estructuras/ArbolBusqueda');
const { estacionesPorInsercion } = require('../src/dominio/ordenInsercion');

function construir(estaciones) {
  const arbol = new ArbolBusqueda();
  for (const estacion of estaciones) arbol.insertar(estacion.codigo, estacion);
  return arbol;
}
function recolectar(arbol, recorrido) {
  const valores = [];
  arbol[recorrido]((estacion) => valores.push(estacion.codigo));
  return valores;
}
function firma(nodo) {
  if (nodo === null) return null;
  return [nodo.codigo, firma(nodo.izquierdo), firma(nodo.derecho)];
}

const arbol = construir(estacionesPorInsercion);
const inorden = recolectar(arbol, 'inorden');
const preorden = recolectar(arbol, 'preorden');
const postorden = recolectar(arbol, 'postorden');
assert.deepEqual(inorden, [10, 20, 25, 27, 29, 30, 35, 40, 45, 50, 52, 54, 56, 58, 59, 60, 65, 70, 80, 90]);
const porCodigo = new Map(estacionesPorInsercion.map((estacion) => [estacion.codigo, estacion]));
const reconstruido = construir(preorden.map((codigo) => porCodigo.get(codigo)));
assert.deepEqual(firma(reconstruido.raiz), firma(arbol.raiz));
assert.equal(postorden.length, 20);
assert.equal(arbol.altura(), 7);
assert.equal(arbol.contarHojas(), 8);
assert.equal(Math.ceil(Math.log2(21)), 5);
console.log('MiniReto 3: recorridos, reconstrucción idéntica, altura 7 y 8 hojas: OK');
