function parentesisBalanceados(texto) {
  const aperturas = new Set(['(', '[', '{']);
  const pareja = new Map([[')', '('], [']', '['], ['}', '{']]);
  const pila = [];
  for (const caracter of texto) {
    if (aperturas.has(caracter)) pila.push(caracter);
    else if (pareja.has(caracter)) {
      if (pila.pop() !== pareja.get(caracter)) return false;
    }
  }
  return pila.length === 0;
}

module.exports = { parentesisBalanceados };
