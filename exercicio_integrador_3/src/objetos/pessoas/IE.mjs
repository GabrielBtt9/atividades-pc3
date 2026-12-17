export default class IE {
  #numero;
  #estado;
  #dataRegistro;

  setNumero(numero) {
    if (numero) {
      this.#numero = numero;
      return true;
    }
    return false;
  }
  getNumero() {
    return this.#numero;
  }

  setEstado(estado) {
    if (estado) {
      this.#estado = estado;
      return true;
    }
    return false;
  }
  getEstado() {
    return this.#estado;
  }

  setDataRegistro(dataRegistro) {
    if (dataRegistro) {
      this.#dataRegistro = dataRegistro;
      return true;
    }
    return false;
  }
  getDataRegistro() {
    return this.#dataRegistro;
  }
}
