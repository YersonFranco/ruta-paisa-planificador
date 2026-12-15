class NodoArbol {
  constructor(valor) {
    this.valor = valor;
    this.hijos = [];
  }

  agregarHijo(nodo) {
    if (!(nodo instanceof NodoArbol)) throw new TypeError('El hijo debe ser una instancia de NodoArbol.');
    this.hijos.push(nodo);
    return nodo;
  }
}

function imprimirArbol(nodo, nivel = 0, salida = []) {
  salida.push(`${'  '.repeat(nivel)}${formatearValor(nodo.valor)}`);
  for (const hijo of nodo.hijos) imprimirArbol(hijo, nivel + 1, salida);
  return salida.join('\n');
}

function contarNodos(nodo) {
  return 1 + nodo.hijos.reduce((total, hijo) => total + contarNodos(hijo), 0);
}

function contarHojas(nodo) {
  if (nodo.hijos.length === 0) return 1;
  return nodo.hijos.reduce((total, hijo) => total + contarHojas(hijo), 0);
}

function altura(nodo) {
  if (nodo.hijos.length === 0) return 1;
  return 1 + Math.max(...nodo.hijos.map(altura));
}

function formatearValor(valor) {
  if (typeof valor === 'string') return valor;
  if (valor.tipo === 'estacion') return `${valor.nombre} (${valor.codigo})`;
  return valor.nombre ?? String(valor);
}

module.exports = { NodoArbol, imprimirArbol, contarNodos, contarHojas, altura };
