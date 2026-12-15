class GrafoDirigido {
  constructor() {
    this.adyacencia = new Map();
  }

  agregarTarea(tarea) {
    if (!this.adyacencia.has(tarea)) this.adyacencia.set(tarea, new Set());
    return this;
  }

  agregarDependencia(requisito, tarea) {
    this.agregarTarea(requisito).agregarTarea(tarea);
    this.adyacencia.get(requisito).add(tarea);
    return this;
  }

  detectarCiclo() {
    const estado = new Map([...this.adyacencia.keys()].map((tarea) => [tarea, 0]));
    const pila = [];
    let ciclo = [];
    const visitar = (tarea) => {
      estado.set(tarea, 1);
      pila.push(tarea);
      for (const siguiente of this.adyacencia.get(tarea)) {
        if (estado.get(siguiente) === 0 && visitar(siguiente)) return true;
        if (estado.get(siguiente) === 1) {
          const inicio = pila.indexOf(siguiente);
          ciclo = pila.slice(inicio).concat(siguiente);
          return true;
        }
      }
      pila.pop();
      estado.set(tarea, 2);
      return false;
    };
    for (const tarea of this.adyacencia.keys()) {
      if (estado.get(tarea) === 0 && visitar(tarea)) break;
    }
    if (ciclo.length === 0) return ciclo;
    const cuerpo = ciclo.slice(0, -1);
    let inicioMenor = 0;
    for (let indice = 1; indice < cuerpo.length; indice += 1) {
      if (String(cuerpo[indice]).localeCompare(String(cuerpo[inicioMenor]), 'es', { numeric: true }) < 0) inicioMenor = indice;
    }
    const normalizado = [...cuerpo.slice(inicioMenor), ...cuerpo.slice(0, inicioMenor)];
    return normalizado.concat(normalizado[0]);
  }

  tieneCiclo() {
    return this.detectarCiclo().length > 0;
  }

  ordenDeEjecucion() {
    const ciclo = this.detectarCiclo();
    if (ciclo.length) throw new Error(`No hay orden válido; ciclo: ${ciclo.join(' → ')}`);
    const visitadas = new Set();
    const finalizacion = [];
    const visitar = (tarea) => {
      if (visitadas.has(tarea)) return;
      visitadas.add(tarea);
      for (const siguiente of this.adyacencia.get(tarea)) visitar(siguiente);
      finalizacion.push(tarea);
    };
    for (const tarea of this.adyacencia.keys()) visitar(tarea);
    return finalizacion.reverse();
  }
}

module.exports = { GrafoDirigido };
