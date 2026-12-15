const assert = require('node:assert/strict');
const { planificar, formatearPlan } = require('../src/planificador');

const plan = planificar(10, 59);
assert.equal(plan.paradas, 7);
assert.deepEqual(plan.codigos, [10, 20, 30, 35, 40, 56, 58, 59]);
assert.deepEqual(plan.lineas, ['A', 'A', 'A', 'A', 'T', 'B', 'B']);
assert.deepEqual(plan.transbordos.map((dato) => dato.codigo), [40, 56]);
assert.match(formatearPlan(plan), /Niquía \(10\).*San Javier \(59\)/);
assert.match(formatearPlan(plan), /Paradas: 7/);
assert.match(formatearPlan(plan), /Hospital: A → T/);
assert.equal(planificar(10, 59, [56]).error.includes('No hay ruta'), true);
assert.match(planificar(10, 59, [999]).error, /No existen las estaciones cerradas/);
assert.match(planificar(10, 999).error, /destino 999/);
assert.match(planificar(999, 10).error, /origen 999/);
assert.deepEqual(planificar(10, 10).codigos, [10]);
console.log('MiniReto 8: planificador CLI, índice, líneas, transbordos y cierres: OK');
