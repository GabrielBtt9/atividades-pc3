const CarteiraDigital = require('./carteiraDigital');

const carteira = new CarteiraDigital();

carteira.definirTitular('João Silva');
carteira.depositar(200);

carteira.consultarSaldo();

carteira.sacar(50);

carteira.exibirInformacoes();
