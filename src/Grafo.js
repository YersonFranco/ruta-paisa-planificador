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
}

function claveArista(a, b) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

module.exports = { Grafo, claveArista };
