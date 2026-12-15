const assert = require('node:assert/strict');
const { crearJerarquiaRed } = require('../src/dominio/jerarquia');
const { contarNodos, contarHojas, altura, imprimirArbol } = require('../src/estructuras/NodoArbol');

const red = crearJerarquiaRed();
assert.equal(contarNodos(red), 29);
assert.equal(contarHojas(red), 23);
assert.equal(altura(red), 4);
assert.match(imprimirArbol(red), /Red Ruta Paisa\n  Línea A/);
console.log('MiniReto 1: jerarquía, recursión, 29 nodos, 23 hojas y altura 4: OK');
