const { estaciones } = require('../dominio/estaciones');

function horaPico(porMinuto, k) {
  if (!Number.isInteger(k) || k <= 0) throw new RangeError('k debe ser un entero positivo.');
  if (k > porMinuto.length) return null;
  let sumaActual = 0;
  for (let indice = 0; indice < k; indice += 1) sumaActual += porMinuto[indice];
  let mejorSuma = sumaActual;
  let mejorInicio = 0;
  for (let final = k; final < porMinuto.length; final += 1) {
    sumaActual += porMinuto[final] - porMinuto[final - k];
    if (sumaActual > mejorSuma) {
      mejorSuma = sumaActual;
      mejorInicio = final - k + 1;
    }
  }
  const minutosAbsolutos = 6 * 60 + mejorInicio;
  const hora = Math.floor(minutosAbsolutos / 60);
  const minuto = minutosAbsolutos % 60;
  return { indiceInicio: mejorInicio, inicio: `${hora}:${String(minuto).padStart(2, '0')}`, total: mejorSuma };
}

function estacionesMasUsadas(validaciones, k = 3) {
  if (!Number.isInteger(k) || k < 0) throw new RangeError('k debe ser un entero no negativo.');
  const frecuencias = new Map();
  for (const validacion of validaciones) {
    const codigo = Number(validacion.estacion);
    frecuencias.set(codigo, (frecuencias.get(codigo) ?? 0) + 1);
  }
  const nombres = new Map(estaciones.map((estacion) => [estacion.codigo, estacion.nombre]));
  return [...frecuencias.entries()]
    .map(([codigo, cantidad]) => ({ codigo, estacion: nombres.get(codigo) ?? `Desconocida (${codigo})`, validaciones: cantidad }))
    .sort((a, b) => b.validaciones - a.validaciones || a.codigo - b.codigo)
    .slice(0, k);
}

function crearValidaciones(cantidad = 50_000, semilla = 20261214) {
  let estado = semilla;
  const aleatorio = () => {
    estado = (estado * 48271) % 2147483647;
    return estado / 2147483647;
  };
  return Array.from({ length: cantidad }, (_, indice) => ({
    tarjeta: `T-${String(Math.floor(aleatorio() * 1000)).padStart(3, '0')}`,
    estacion: estaciones[Math.floor(aleatorio() * estaciones.length)].codigo,
    hora: `${6 + Math.floor(indice / 60)}:${String(indice % 60).padStart(2, '0')}`,
    valor: 3000,
  }));
}

const porMinuto = [120, 135, 150, 180, 210, 260, 310, 340, 330, 300,
  280, 250, 240, 260, 290, 320, 350, 360, 310, 270];

module.exports = { horaPico, estacionesMasUsadas, crearValidaciones, porMinuto };
