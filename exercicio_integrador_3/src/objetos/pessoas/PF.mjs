import Pessoa from './Pessoa.mjs';

export default class PF extends Pessoa {
  #cpf;
  #titulo;
  #dataNascimento; 

  setCPF(cpf) {
    if (cpf) {
      this.#cpf = cpf;
      return true;
    }
    return false;
  }
  getCPF() {
    return this.#cpf;
  }

  setTitulo(titulo) {
    if (titulo) {
      this.#titulo = titulo;
      return true;
    }
    return false;
  }
  getTitulo() {
    return this.#titulo;
  }

  
  setDataNascimento(dataNascimento) {
    if (dataNascimento) {
      this.#dataNascimento = dataNascimento;
      return true;
    }
    return false;
  }
  getDataNascimento() {
    return this.#dataNascimento;
  }
}
