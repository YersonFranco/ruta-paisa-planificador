const { construirIndice } = require('./indice');
const { crearRed } = require('./red');
const { estaciones } = require('./estaciones');

function planificar(origen, destino, cerradas = []) {
  const indice = construirIndice();
  const salida = indice.buscar(Number(origen));
  const llegada = indice.buscar(Number(destino));
  if (salida.estacion === null) return { error: `No existe la estación de origen ${origen}.` };
  if (llegada.estacion === null) return { error: `No existe la estación de destino ${destino}.` };

  const cerradasNumericas = cerradas.map(Number);
  const desconocidas = cerradasNumericas.filter((codigo) => indice.buscar(codigo).estacion === null);
  if (desconocidas.length) return { error: `No existen las estaciones cerradas: ${desconocidas.join(', ')}.` };

  const red = crearRed();
  const ruta = red.rutaMasCorta(Number(origen), Number(destino), cerradasNumericas);
  if (ruta === null) return { error: `No hay ruta de ${salida.estacion.nombre} a ${llegada.estacion.nombre} con esos cierres.` };
  const nombres = new Map(estaciones.map((estacion) => [estacion.codigo, estacion.nombre]));
  const lineas = [];
  for (let indiceTramo = 0; indiceTramo < ruta.ruta.length - 1; indiceTramo += 1) {
    const codigo = ruta.ruta[indiceTramo];
    const opciones = red.lineaEntre(codigo, ruta.ruta[indiceTramo + 1]);
    if (indiceTramo > 0 && opciones.includes(lineas[indiceTramo - 1])) lineas.push(lineas[indiceTramo - 1]);
    else lineas.push(opciones[0]);
  }
  const transbordos = [];
  for (let indiceLinea = 1; indiceLinea < lineas.length; indiceLinea += 1) {
    if (lineas[indiceLinea] !== lineas[indiceLinea - 1]) {
      const codigo = ruta.ruta[indiceLinea];
      transbordos.push({ codigo, estacion: nombres.get(codigo), desde: lineas[indiceLinea - 1], hacia: lineas[indiceLinea] });
    }
  }
  return {
    origen: salida.estacion,
    destino: llegada.estacion,
    codigos: ruta.ruta,
    estaciones: ruta.ruta.map((codigo) => ({ codigo, nombre: nombres.get(codigo) })),
    lineas,
    paradas: ruta.paradas,
    transbordos,
    cerradas: cerradasNumericas,
  };
}

function formatearPlan(resultado) {
  if (resultado.error) return resultado.error;
  const pasos = resultado.estaciones.map((estacion, indice) => {
    if (indice === resultado.estaciones.length - 1) return `${estacion.nombre} (${estacion.codigo})`;
    return `${estacion.nombre} (${estacion.codigo}) — Línea ${resultado.lineas[indice]}`;
  });
  const detalleTransbordos = resultado.transbordos.length
    ? resultado.transbordos.map((dato) => `${dato.estacion}: ${dato.desde} → ${dato.hacia}`).join('; ')
    : 'ninguno';
  return [
    `Ruta: ${pasos.join(' → ')}`,
    `Paradas: ${resultado.paradas}`,
    `Transbordos: ${resultado.transbordos.length} (${detalleTransbordos})`,
    ...(resultado.cerradas.length ? [`Cerradas: ${resultado.cerradas.join(', ')}`] : []),
  ].join('\n');
}

function ejecutar(argv = process.argv.slice(2)) {
  if (argv[0] === '--mantenimiento') {
    require('./retos/mantenimiento').reporteMantenimiento();
    return 0;
  }
  const argumentos = [...argv];
  const marcador = argumentos.indexOf('--cerradas');
  let cerradas = [];
  if (marcador >= 0) {
    cerradas = (argumentos[marcador + 1] ?? '').split(',').filter(Boolean);
    argumentos.splice(marcador, 2);
  }
  if (argumentos.length !== 2 || argumentos.some((valor) => !/^\d+$/.test(valor))) {
    console.log('Uso: node src/planificador.js <origen> <destino> [--cerradas codigo,codigo]');
    return 2;
  }
  const resultado = planificar(argumentos[0], argumentos[1], cerradas);
  console.log(formatearPlan(resultado));
  return resultado.error ? 1 : 0;
}

if (require.main === module) process.exitCode = ejecutar();

module.exports = { planificar, formatearPlan, ejecutar };
