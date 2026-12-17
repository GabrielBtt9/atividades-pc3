export default class PJDAOLocal {
  constructor() {
    this.chave = 'pessoasJuridicas';
  }

  listar() {
    const dados = localStorage.getItem(this.chave);
    return dados ? JSON.parse(dados) : [];
  }

  gerarId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
  }

  toPlain(pj) {
    const end = pj.getEndereco();
    const ie = pj.getIE();
    const telefones = pj.getTelefones() || [];

    return {
      nome: pj.getNome(),
      email: pj.getEmail(),
      cnpj: pj.getCNPJ(),
      nomeFantasia: pj.getNomeFantasia(), // Novo atributo serializado
      endereco: end
        ? {
            cep: end.getCep(),
            logradouro: end.getLogradouro(),
            bairro: end.getBairro(),
            cidade: end.getCidade(),
            uf: end.getUf(),
            regiao: end.getRegiao(),
          }
        : null,
      telefones: telefones.map((t) => ({
        ddd: t.getDdd(),
        numero: t.getNumero(),
      })),
      ie: ie
        ? {
            numero: ie.getNumero(),
            estado: ie.getEstado(),
            dataRegistro: ie.getDataRegistro(),
          }
        : null,
    };
  }

  salvar(pj) {
    const lista = this.listar();
    const plain = this.toPlain(pj);
    plain.id = this.gerarId();
    lista.push(plain);
    localStorage.setItem(this.chave, JSON.stringify(lista));
    return plain;
  }

  atualizar(id, novoPJ) {
    const lista = this.listar();
    const index = lista.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const plain = this.toPlain(novoPJ);
    plain.id = id;
    lista[index] = plain;
    localStorage.setItem(this.chave, JSON.stringify(lista));
    return plain;
  }

  excluir(id) {
    const lista = this.listar();
    const novaLista = lista.filter((item) => item.id !== id);
    localStorage.setItem(this.chave, JSON.stringify(novaLista));
  }
}
