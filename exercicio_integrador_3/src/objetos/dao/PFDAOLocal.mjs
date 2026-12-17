export default class PFDAOLocal {
  constructor() {
    this.chave = 'pessoasFisicas';
  }

  listar() {
    const dados = localStorage.getItem(this.chave);
    return dados ? JSON.parse(dados) : [];
  }

  gerarId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
  }

  toPlain(pf) {
    const end = pf.getEndereco();
    const titulo = pf.getTitulo();
    const telefones = pf.getTelefones() || [];

    return {
      nome: pf.getNome(),
      email: pf.getEmail(),
      cpf: pf.getCPF(),
      dataNascimento: pf.getDataNascimento(), // Novo atributo serializado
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
      titulo: titulo
        ? {
            numero: titulo.getNumero(),
            zona: titulo.getZona(),
            secao: titulo.getSecao(),
          }
        : null,
    };
  }

  salvar(pf) {
    const lista = this.listar();
    const plain = this.toPlain(pf);
    plain.id = this.gerarId();
    lista.push(plain);
    localStorage.setItem(this.chave, JSON.stringify(lista));
    return plain;
  }

  atualizar(id, novoPF) {
    const lista = this.listar();
    const index = lista.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const plain = this.toPlain(novoPF);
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
