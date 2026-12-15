const assert = require('node:assert/strict');
const { construirGrafoTareas, tareas, diagnosticarMantenimiento } = require('../src/retos/mantenimiento');
const original = construirGrafoTareas(tareas);
assert.deepEqual(original.detectarCiclo(), ['T3', 'T4', 'T5', 'T3']);
assert.equal(original.tieneCiclo(), true);
assert.throws(() => original.ordenDeEjecucion(), /No hay orden válido/);
const diagnostico = diagnosticarMantenimiento();
assert.equal(diagnostico.corregidoSinCiclos, true);
assert.deepEqual(diagnostico.ordenCodigos, ['T1', 'T2', 'T5', 'T3', 'T4', 'T6']);
const posiciones = new Map(diagnostico.ordenCodigos.map((codigo, indice) => [codigo, indice]));
for (const tarea of diagnostico.tareasCorregidas) {
  for (const requisito of tarea.requiere) assert.ok(posiciones.get(requisito) < posiciones.get(tarea.codigo));
}
const simple = construirGrafoTareas([{ codigo: 'A', requiere: [] }, { codigo: 'B', requiere: ['A'] }]);
assert.deepEqual(simple.ordenDeEjecucion(), ['A', 'B']);
console.log('MiniReto 11: ciclo T3-T4-T5, corrección y orden topológico: OK');
