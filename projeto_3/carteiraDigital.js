class CarteiraDigital{

    #titular;
    #saldo = 0;

    definirTitular(nome){
        this.#titular = nome;
    }

    cosultarTitular(){
        console.log("O titular é : ", this.#titular);
    }

    depositar(valor){
        this.#saldo = valor;
        console.log("Voce depositou: ", this.#saldo);
    }

    sacar(valor){
        if(valor > this.#saldo){
            console.log("Saldo insuficiente para saque");
            return;
        }
        console.log("Voce sacou: ", valor);
        this.#saldo-=valor;
    }

    consultarSaldo(){
        console.log("Seu saldo é: ", this.#saldo);
    }

    exibirInformacoes(){
        console.log("Titular: ", this.#titular);
        console.log("Saldo: ", this.#saldo);

    }
}

module.exports = CarteiraDigital;