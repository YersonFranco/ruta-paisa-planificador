const { Cola } = require('./Cola');

class Grafo {
  constructor() {
    this.adyacencia = new Map();
    this.lineasArista = new Map();
    this.conexiones = 0;
  }

  agregarEstacion(codigo) {
    if (!Number.isInteger(codigo)) throw new TypeError('El código debe ser un entero.');
    if (!this.adyacencia.has(codigo)) this.adyacencia.set(codigo, new Set());
    return this;
  }

  conectar(a, b, linea) {
    if (a === b) throw new RangeError('No se permiten conexiones de una estación consigo misma.');
    this.agregarEstacion(a).agregarEstacion(b);
    const nuevos = !this.adyacencia.get(a).has(b);
    this.adyacencia.get(a).add(b);
    this.adyacencia.get(b).add(a);
    if (nuevos) this.conexiones += 1;
    const clave = claveArista(a, b);
    if (!this.lineasArista.has(clave)) this.lineasArista.set(clave, new Set());
    if (linea) this.lineasArista.get(clave).add(linea);
    return this;
  }

  vecinos(codigo) {
    return [...(this.adyacencia.get(codigo) ?? [])];
  }

  grado(codigo) {
    return this.adyacencia.get(codigo)?.size ?? 0;
  }

  numeroEstaciones() {
    return this.adyacencia.size;
  }

  numeroConexiones() {
    return this.conexiones;
  }

  transbordos() {
    return [...this.adyacencia.keys()].filter((codigo) => this.grado(codigo) > 2);
  }

  lineaEntre(a, b) {
    return [...(this.lineasArista.get(claveArista(a, b)) ?? [])];
  }

  dfs(inicio, cerradas = new Set()) {
    const bloqueadas = normalizarCerradas(cerradas);
    const visitados = new Set();
    if (bloqueadas.has(inicio) || !this.adyacencia.has(inicio)) return visitados;
    const recorrer = (codigo) => {
      if (visitados.has(codigo) || bloqueadas.has(codigo)) return;
      visitados.add(codigo);
      for (const vecino of this.vecinos(codigo)) recorrer(vecino);
    };
    recorrer(inicio);
    return visitados;
  }

  dfsIterativo(inicio, cerradas = new Set()) {
    const bloqueadas = normalizarCerradas(cerradas);
    const visitados = new Set();
    if (bloqueadas.has(inicio) || !this.adyacencia.has(inicio)) return visitados;
    const pila = [inicio];
    while (pila.length > 0) {
      const codigo = pila.pop();
      if (visitados.has(codigo) || bloqueadas.has(codigo)) continue;
      visitados.add(codigo);
      const vecinos = this.vecinos(codigo);
      for (let indice = vecinos.length - 1; indice >= 0; indice -= 1) pila.push(vecinos[indice]);
    }
    return visitados;
  }

  componentes(cerradas = new Set()) {
    const bloqueadas = normalizarCerradas(cerradas);
    const visitados = new Set(bloqueadas);
    const grupos = [];
    for (const codigo of this.adyacencia.keys()) {
      if (visitados.has(codigo)) continue;
      const grupo = this.dfs(codigo, bloqueadas);
      grupos.push(grupo);
      for (const miembro of grupo) visitados.add(miembro);
    }
    return grupos;
  }

  estacionesCriticas() {
    const cantidadBase = this.componentes().length;
    const criticas = [];
    for (const codigo of this.adyacencia.keys()) {
      const grupos = this.componentes(new Set([codigo]));
      if (grupos.length > cantidadBase) criticas.push({ codigo, componentes: grupos });
    }
    return criticas;
  }

  rutaMasCorta(origen, destino, cerradas = new Set()) {
    const bloqueadas = normalizarCerradas(cerradas);
    if (!this.adyacencia.has(origen) || !this.adyacencia.has(destino)
      || bloqueadas.has(origen) || bloqueadas.has(destino)) return null;
    if (origen === destino) return { ruta: [origen], paradas: 0 };

    const cola = new Cola();
    cola.encolar(origen);
    const visitados = new Set([origen]);
    const padres = new Map([[origen, null]]);
    while (!cola.estaVacia()) {
      const actual = cola.desencolar();
      for (const vecino of this.vecinos(actual)) {
        if (bloqueadas.has(vecino) || visitados.has(vecino)) continue;
        visitados.add(vecino);
        padres.set(vecino, actual);
        if (vecino === destino) {
          const ruta = [];
          let codigo = destino;
          while (codigo !== null) {
            ruta.push(codigo);
            codigo = padres.get(codigo);
          }
          ruta.reverse();
          return { ruta, paradas: ruta.length - 1 };
        }
        cola.encolar(vecino);
      }
    }
    return null;
  }
}

function claveArista(a, b) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

function normalizarCerradas(cerradas) {
  return cerradas instanceof Set ? cerradas : new Set(cerradas ?? []);
}

module.exports = { Grafo, claveArista };
