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

  inorden(callback) {
    const recorrer = (nodo) => {
      if (nodo === null) return;
      recorrer(nodo.izquierdo);
      callback(nodo.estacion);
      recorrer(nodo.derecho);
    };
    recorrer(this.raiz);
  }

  preorden(callback) {
    const recorrer = (nodo) => {
      if (nodo === null) return;
      callback(nodo.estacion);
      recorrer(nodo.izquierdo);
      recorrer(nodo.derecho);
    };
    recorrer(this.raiz);
  }

  postorden(callback) {
    const recorrer = (nodo) => {
      if (nodo === null) return;
      recorrer(nodo.izquierdo);
      recorrer(nodo.derecho);
      callback(nodo.estacion);
    };
    recorrer(this.raiz);
  }

  altura() {
    const medir = (nodo) => nodo === null ? 0 : 1 + Math.max(medir(nodo.izquierdo), medir(nodo.derecho));
    return medir(this.raiz);
  }

  contarHojas() {
    const contar = (nodo) => {
      if (nodo === null) return 0;
      if (nodo.izquierdo === null && nodo.derecho === null) return 1;
      return contar(nodo.izquierdo) + contar(nodo.derecho);
    };
    return contar(this.raiz);
  }

  minimo() {
    let actual = this.raiz;
    if (actual === null) return null;
    while (actual.izquierdo !== null) actual = actual.izquierdo;
    return actual.estacion;
  }

  maximo() {
    let actual = this.raiz;
    if (actual === null) return null;
    while (actual.derecho !== null) actual = actual.derecho;
    return actual.estacion;
  }

  rango(desde, hasta) {
    const resultado = [];
    const recorrer = (nodo) => {
      if (nodo === null) return;
      if (nodo.codigo > desde) recorrer(nodo.izquierdo);
      if (nodo.codigo >= desde && nodo.codigo <= hasta) resultado.push(nodo.estacion);
      if (nodo.codigo < hasta) recorrer(nodo.derecho);
    };
    if (desde <= hasta) recorrer(this.raiz);
    return resultado;
  }
}

module.exports = { NodoBinario, ArbolBusqueda };
