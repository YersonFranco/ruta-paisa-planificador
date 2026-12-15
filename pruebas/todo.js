const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { NodoArbol, contarNodos, contarHojas, altura } = require('../src/estructuras/NodoArbol');
const { crearJerarquiaRed } = require('../src/dominio/jerarquia');
const { ArbolBusqueda } = require('../src/estructuras/ArbolBusqueda');
const { estacionesPorInsercion } = require('../src/dominio/ordenInsercion');
const { construirIndice } = require('../src/dominio/indice');
const { crearRed } = require('../src/dominio/red');
const { planificar, listarEstaciones, estacionesEnRango, estacionesCriticas } = require('../src/planificador');
const { validacionesDuplicadas, montoACorregir, ejemploPDF } = require('../src/retos/duplicados');
const { horaPico, estacionesMasUsadas, crearValidaciones, porMinuto } = require('../src/retos/demanda');
const { diagnosticarMantenimiento, tareas, construirGrafoTareas } = require('../src/retos/mantenimiento');
const { parentesisBalanceados } = require('../src/retos/balanceo');
const { Cola } = require('../src/estructuras/Cola');

let fallos = 0;
function verificar(nombre, comprobacion) {
  try {
    comprobacion();
    console.log(`OK - ${nombre}`);
  } catch (error) {
    fallos += 1;
    console.error(`FALLA - ${nombre}: ${error.message}`);
  }
}

function ejecutarCLI(...argumentos) {
  return spawnSync(process.execPath, [path.join(__dirname, '../src/planificador.js'), ...argumentos], { encoding: 'utf8' });
}

verificar('MiniReto 1: árbol jerárquico normal y nodo hoja', () => {
  const red = crearJerarquiaRed();
  assert.equal(contarNodos(red), 29);
  assert.equal(contarHojas(red), 23);
  assert.equal(altura(red), 4);
  const hoja = new NodoArbol('hoja');
  assert.equal(contarHojas(hoja), 1);
});

verificar('MiniRetos 2–3: BST, recorridos y búsqueda ausente', () => {
  const bst = new ArbolBusqueda();
  for (const estacion of estacionesPorInsercion) bst.insertar(estacion.codigo, estacion);
  assert.equal(bst.buscar(50).comparaciones, 1);
  assert.equal(bst.buscar(33).estacion, null);
  const orden = [];
  bst.inorden((estacion) => orden.push(estacion.codigo));
  assert.deepEqual(orden, [...orden].sort((a, b) => a - b));
  assert.equal(bst.altura(), 7);
});

verificar('MiniReto 4: mínimo, máximo, rango normal y rango vacío', () => {
  const indice = construirIndice();
  assert.equal(indice.minimo().codigo, 10);
  assert.equal(indice.maximo().codigo, 90);
  assert.deepEqual(indice.rango(10, 30).map((e) => e.codigo), [10, 20, 25, 27, 29, 30]);
  assert.deepEqual(indice.rango(31, 34), []);
  assert.equal(construirIndice([]).maximo(), null);
});

verificar('MiniReto 5: grafo conectado, conexiones y red vacía/desconocida', () => {
  const red = crearRed();
  assert.equal(red.numeroEstaciones(), 20);
  assert.equal(red.numeroConexiones(), 21);
  assert.equal(red.dfs(10).size, 20);
  assert.equal(red.grado(999), 0);
});

verificar('MiniReto 6: DFS, componentes y cierre de Estadio', () => {
  const red = crearRed();
  assert.deepEqual(red.dfs(10, [10]).size, 0);
  const componentes = red.componentes([56]).map((grupo) => [...grupo].sort((a, b) => a - b));
  assert.equal(componentes.length, 2);
  assert.deepEqual(componentes.find((grupo) => grupo.length === 2), [58, 59]);
  assert.ok(estacionesCriticas().some((estacion) => estacion.codigo === 56));
});

verificar('MiniReto 7: ruta mínima, origen igual y destino inalcanzable', () => {
  const red = crearRed();
  assert.equal(red.rutaMasCorta(10, 59).paradas, 7);
  assert.deepEqual(red.rutaMasCorta(10, 10).ruta, [10]);
  assert.equal(red.rutaMasCorta(10, 59, [56]), null);
  assert.equal(red.rutaMasCorta(999, 59), null);
});

verificar('MiniReto 8: planificador y cinco consultas CLI', () => {
  const viaje = planificar(10, 59);
  assert.equal(viaje.paradas, 7);
  assert.deepEqual(viaje.transbordos.map((x) => x.estacion), ['Hospital', 'Estadio']);
  assert.ok(planificar(10, 59, [56]).error);
  assert.equal(listarEstaciones().length, 20);
  assert.equal(estacionesEnRango(31, 34).length, 0);
  assert.equal(estacionesCriticas().length, 11);
  assert.match(ejecutarCLI('--listado').stdout, /10 Niquía/);
  assert.match(ejecutarCLI('--rango', '10', '30').stdout, /30 Caribe/);
  assert.match(ejecutarCLI('--criticas').stdout, /Estadio \(56\)/);
  assert.match(ejecutarCLI('--mantenimiento').stdout, /T3 → T4 → T5 → T3/);
  assert.match(ejecutarCLI('10', '59').stdout, /Paradas: 7/);
});

verificar('MiniReto 9: Set duplicados y monto corregido', () => {
  assert.equal(validacionesDuplicadas(ejemploPDF).length, 2);
  assert.equal(montoACorregir(ejemploPDF), 6000);
  assert.equal(validacionesDuplicadas([]).length, 0);
});

verificar('MiniReto 10: ventana deslizante y conteo de estaciones', () => {
  assert.deepEqual(horaPico(porMinuto, 5), { indiceInicio: 14, inicio: '6:14', total: 1630 });
  assert.equal(horaPico([], 1), null);
  const registros = crearValidaciones(50_000);
  assert.equal(estacionesMasUsadas(registros, 3).length, 3);
  assert.deepEqual(estacionesMasUsadas([], 3), []);
});

verificar('MiniReto 11: ciclo dirigido y orden topológico', () => {
  const ciclo = construirGrafoTareas(tareas).detectarCiclo();
  assert.deepEqual(ciclo, ['T3', 'T4', 'T5', 'T3']);
  const plan = diagnosticarMantenimiento();
  assert.equal(plan.corregidoSinCiclos, true);
  assert.deepEqual(plan.ordenCodigos, ['T1', 'T2', 'T5', 'T3', 'T4', 'T6']);
});

verificar('Reto de entrevista: pila de paréntesis balanceados', () => {
  assert.equal(parentesisBalanceados('({[]})'), true);
  assert.equal(parentesisBalanceados('([)]'), false);
  assert.equal(parentesisBalanceados(''), true);
  assert.equal(parentesisBalanceados('(('), false);
});

verificar('Estructura FIFO: cola vacía y orden de salida', () => {
  const cola = new Cola();
  assert.equal(cola.desencolar(), undefined);
  cola.encolar('A'); cola.encolar('B');
  assert.equal(cola.desencolar(), 'A');
  assert.equal(cola.desencolar(), 'B');
  assert.equal(cola.estaVacia(), true);
});

console.log(`\nResultado: ${fallos === 0 ? 'OK' : `${fallos} prueba(s) FALLA`}.`);
if (fallos > 0) process.exitCode = 1;
