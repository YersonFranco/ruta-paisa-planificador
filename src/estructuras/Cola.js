class Cola {
  constructor() {
    this.elementos = [];
    this.frente = 0;
  }

  encolar(valor) {
    this.elementos.push(valor);
  }

  desencolar() {
    if (this.estaVacia()) return undefined;
    const valor = this.elementos[this.frente];
    this.elementos[this.frente] = undefined;
    this.frente += 1;
    if (this.frente > 64 && this.frente * 2 >= this.elementos.length) {
      this.elementos = this.elementos.slice(this.frente);
      this.frente = 0;
    }
    return valor;
  }

  estaVacia() {
    return this.frente >= this.elementos.length;
  }

  longitud() {
    return this.elementos.length - this.frente;
  }
}

module.exports = { Cola };
