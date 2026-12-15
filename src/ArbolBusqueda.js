class NodoBinario {
  constructor(codigo, estacion) {
    this.codigo = codigo;
    this.estacion = estacion;
    this.izquierdo = null;
    this.derecho = null;
  }
}

class ArbolBusqueda {
  constructor() {
    this.raiz = null;
  }

  insertar(codigo, estacion) {
    if (!Number.isInteger(codigo)) throw new TypeError('El código de estación debe ser un entero.');
    const nuevo = new NodoBinario(codigo, estacion);
    if (this.raiz === null) {
      this.raiz = nuevo;
      return true;
    }
    let actual = this.raiz;
    while (true) {
      if (codigo === actual.codigo) return false;
      const lado = codigo < actual.codigo ? 'izquierdo' : 'derecho';
      if (actual[lado] === null) {
        actual[lado] = nuevo;
        return true;
      }
      actual = actual[lado];
    }
  }

  buscar(codigo) {
    let actual = this.raiz;
    let comparaciones = 0;
    while (actual !== null) {
      comparaciones += 1;
      if (codigo === actual.codigo) return { estacion: actual.estacion, comparaciones };
      actual = codigo < actual.codigo ? actual.izquierdo : actual.derecho;
    }
    return { estacion: null, comparaciones };
  }
}

module.exports = { NodoBinario, ArbolBusqueda };
