import Pessoa from './Pessoa.mjs';

export default class PJ extends Pessoa {
  #cnpj;
  #ie;
  #nomeFantasia; 

  setCNPJ(cnpj) {
    if (cnpj) {
      this.#cnpj = cnpj;
      return true;
    }
    return false;
  }
  getCNPJ() {
    return this.#cnpj;
  }

  setIE(ie) {
    if (ie) {
      this.#ie = ie;
      return true;
    }
    return false;
  }
  getIE() {
    return this.#ie;
  }

  
  setNomeFantasia(nomeFantasia) {
    if (nomeFantasia && String(nomeFantasia).trim().length > 0) {
      this.#nomeFantasia = String(nomeFantasia).trim();
      return true;
    }
    return false;
  }
  getNomeFantasia() {
    return this.#nomeFantasia;
  }
}
