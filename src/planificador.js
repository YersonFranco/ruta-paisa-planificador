const { planificar, formatearPlan } = require('./dominio/planificadorCore');
const { construirIndice } = require('./dominio/indice');
const { estaciones } = require('./dominio/estaciones');
const { crearRed } = require('./dominio/red');

function listarEstaciones() {
  const listado = [];
  construirIndice().inorden((estacion) => listado.push(estacion));
  return listado;
}

function estacionesEnRango(desde, hasta) {
  return construirIndice().rango(Number(desde), Number(hasta));
}

function estacionesCriticas() {
  const nombres = new Map(estaciones.map((estacion) => [estacion.codigo, estacion.nombre]));
  return crearRed().estacionesCriticas().map(({ codigo, componentes }) => ({
    codigo,
    estacion: nombres.get(codigo),
    componentes: componentes.map((grupo) => [...grupo].map((miembro) => nombres.get(miembro))),
  }));
}

function ejecutar(argv = process.argv.slice(2)) {
  if (argv[0] === '--mantenimiento') {
    require('./retos/mantenimiento').reporteMantenimiento();
    return 0;
  }
  if (argv[0] === '--listado' && argv.length === 1) {
    for (const estacion of listarEstaciones()) console.log(`${estacion.codigo} ${estacion.nombre}`);
    return 0;
  }
  if (argv[0] === '--rango' && argv.length === 3 && argv.slice(1).every((valor) => /^\d+$/.test(valor))) {
    const lista = estacionesEnRango(argv[1], argv[2]);
    console.log(lista.length ? lista.map((estacion) => `${estacion.codigo} ${estacion.nombre}`).join('\n') : 'El rango no contiene estaciones.');
    return 0;
  }
  if (argv[0] === '--criticas' && argv.length === 1) {
    for (const dato of estacionesCriticas()) {
      console.log(`${dato.estacion} (${dato.codigo}) → ${dato.componentes.length} componentes al cerrarla`);
    }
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
    console.log('Uso: node src/planificador.js <origen> <destino> [--cerradas codigos]');
    console.log('Consultas: --listado | --rango <desde> <hasta> | --criticas | --mantenimiento');
    return 2;
  }
  const resultado = planificar(argumentos[0], argumentos[1], cerradas);
  console.log(formatearPlan(resultado));
  return resultado.error ? 1 : 0;
}

if (require.main === module) process.exitCode = ejecutar();

module.exports = { planificar, formatearPlan, listarEstaciones, estacionesEnRango, estacionesCriticas, ejecutar };
