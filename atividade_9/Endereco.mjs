export default class Endereco {
  // Atributos existentes
  #cep;
  #logradouro;
  #bairro;
  #localidade;
  #uf;

  // Novos atributos privados (Parte 3)
  #complemento;
  #regiao;
  #ibge;
  #ddd;

  // Método assíncrono atualizado (Parte 4)
  async setCep(cep) {
    // Limpa caracteres não numéricos para validação básica
    const cepLimpo = String(cep).replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
      throw new Error('CEP inválido: o CEP deve conter exatamente 8 dígitos.');
    }

    const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error(
        `Erro ao consultar a API ViaCEP. Status: ${resposta.status}`
      );
    }

    const dados = await resposta.json();

    if (dados.erro) {
      throw new Error(`O CEP ${cep} não foi encontrado.`);
    }

    // Atribuição dos atributos já existentes
    this.#cep = dados.cep;
    this.#logradouro = dados.logradouro;
    this.#bairro = dados.bairro;
    this.#localidade = dados.localidade;
    this.#uf = dados.uf;

    // Atribuição dos novos atributos
    this.#complemento = dados.complemento;
    this.#regiao = dados.regiao;
    this.#ibge = dados.ibge;
    this.#ddd = dados.ddd;
  }

  // Getters existentes
  getCep() {
    return this.#cep;
  }

  getLogradouro() {
    return this.#logradouro;
  }

  getBairro() {
    return this.#bairro;
  }

  getLocalidade() {
    return this.#localidade;
  }

  getUf() {
    return this.#uf;
  }

  // Novos getters (Parte 5)
  getComplemento() {
    return this.#complemento;
  }

  getRegiao() {
    return this.#regiao;
  }

  getIbge() {
    return this.#ibge;
  }

  getDdd() {
    return this.#ddd;
  }

  // Desafio Extra 2: método formatado usando os atributos encapsulados
  mostrarEnderecoCompleto() {
    const complementoTexto = this.#complemento
      ? `, ${this.#complemento}`
      : ' (sem complemento)';

    return `${this.#logradouro}${complementoTexto} - ${this.#bairro}, ${
      this.#localidade
    }/${this.#uf} | CEP: ${this.#cep} | Região: ${this.#regiao} | DDD: ${
      this.#ddd
    } | IBGE: ${this.#ibge}`;
  }
}
