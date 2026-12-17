import Endereco from './Endereco.mjs';

async function testarConsulta(cepParaTestar) {
  const endereco = new Endereco();

  try {
    console.log(`\nConsultando CEP: ${cepParaTestar}...`);
    await endereco.setCep(cepParaTestar);

    // Só é executado se setCep() for concluído sem erro
    console.log('--- Dados do Endereço ---');
    console.log(`CEP: ${endereco.getCep()}`);
    console.log(`Logradouro: ${endereco.getLogradouro()}`);
    // Desafio Extra 1: mensagem alternativa se vier vazio
    console.log(`Complemento: ${endereco.getComplemento() || 'não informado'}`);
    console.log(`Bairro: ${endereco.getBairro()}`);
    console.log(`Cidade: ${endereco.getLocalidade()}`);
    console.log(`UF: ${endereco.getUf()}`);
    console.log(`Região: ${endereco.getRegiao()}`);
    console.log(`DDD: ${endereco.getDdd()}`);
    console.log(`Código IBGE: ${endereco.getIbge()}`);

    // Desafio Extra 2
    console.log('\nResumo completo:');
    console.log(endereco.mostrarEnderecoCompleto());
  } catch (erro) {
    console.error(`Erro na consulta: ${erro.message}`);
  }
}

async function executarTestes() {
  // Teste 1: CEP válido
  await testarConsulta('72015565');

  // Teste 2: CEP inválido/inexistente
  await testarConsulta('00000000');
}

executarTestes();
