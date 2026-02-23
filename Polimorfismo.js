class NaveEspacial {
    // Atributos
    nome;
    #estaVoando;

    // Construtor
    constructor(nome) {
        this.nome = nome;
        this.#estaVoando = false;
    }

    // Métodos
    voar() {
        if (!this.#estaVoando) {
            this.#estaVoando = true;
        }
        return `${this.nome} está voando pelo espaço 🚀`;
    }

    pousar() {
        if (this.#estaVoando) {
            this.#estaVoando = false;
        }
        return `${this.nome} pousou 🛬`;
    }

    receberInfo() {
        return this.#estaVoando ? 'Sim' : 'Não';
    }
}

// Classe Sith herdando de NaveEspacial
class NaveSith extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} entrou no hiperespaço sob o comando do malvado e brabo Lord ${this.mestre}`;
    }
}

// Instanciando objeto Sith
const minhaNaveSith = new NaveSith('Estrela da Morte', 'Darth Vader');

console.log(minhaNaveSith.voar());
console.log(minhaNaveSith.ativarHiperespaco());

console.log("------")
console.log('Está voando?', minhaNaveSith.receberInfo());
console.log(minhaNaveSith.pousar());
console.log('Está voando?', minhaNaveSith.receberInfo());
