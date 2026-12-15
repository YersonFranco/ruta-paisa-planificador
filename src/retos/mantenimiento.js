const { GrafoDirigido } = require('../estructuras/GrafoDirigido');

const tareas = [
  { codigo: 'T1', descripcion: 'Cerrar el tramo Caribe–Universidad', requiere: [] },
  { codigo: 'T2', descripcion: 'Cambiar rieles del tramo', requiere: ['T1'] },
  { codigo: 'T3', descripcion: 'Actualizar software de señalización', requiere: ['T5'] },
  { codigo: 'T4', descripcion: 'Probar la señalización', requiere: ['T2', 'T3'] },
  { codigo: 'T5', descripcion: 'Instalar sensores nuevos', requiere: ['T4'] },
  { codigo: 'T6', descripcion: 'Reabrir el tramo', requiere: ['T4'] },
];

function construirGrafoTareas(definiciones) {
  const grafo = new GrafoDirigido();
  for (const tarea of definiciones) grafo.agregarTarea(tarea.codigo);
  for (const tarea of definiciones) {
    for (const requisito of tarea.requiere) grafo.agregarDependencia(requisito, tarea.codigo);
  }
  return grafo;
}

function diagnosticarMantenimiento() {
  const original = construirGrafoTareas(tareas);
  const corregidas = tareas.map((tarea) => ({
    ...tarea,
    requiere: tarea.codigo === 'T5' ? ['T2'] : [...tarea.requiere],
  }));
  const planCorregido = construirGrafoTareas(corregidas);
  const orden = planCorregido.ordenDeEjecucion();
  const descripcion = new Map(tareas.map((tarea) => [tarea.codigo, tarea.descripcion]));
  return {
    cicloOriginal: original.detectarCiclo(),
    ordenCodigos: orden,
    orden: orden.map((codigo) => ({ codigo, descripcion: descripcion.get(codigo) })),
    corregidoSinCiclos: !planCorregido.tieneCiclo(),
    grafoCorregido: planCorregido,
    tareasCorregidas: corregidas,
  };
}

function reporteMantenimiento() {
  const diagnostico = diagnosticarMantenimiento();
  console.log(`Plan original: ciclo ${diagnostico.cicloOriginal.join(' → ')}`);
  console.log('Corrección: instalar sensores después de cambiar rieles (T2), antes de actualizar software (T3).');
  console.log('Plan corregido sin ciclos:', diagnostico.corregidoSinCiclos);
  console.log('Orden válido:', diagnostico.orden.map((tarea) => `${tarea.codigo}: ${tarea.descripcion}`).join(' → '));
}

module.exports = { tareas, construirGrafoTareas, diagnosticarMantenimiento, reporteMantenimiento };
