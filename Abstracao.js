class NaveEspacial {
    nome;
    estaVoando;
    /* ATRIBUTOS
    + nome: String
    + estaVoando: Boolean
    */

    /* METODOS
    +voar(): String
    +pousar(): void
    */

    constructor(nome) {
        this.nome = nome;
        this.estaVoando = false;
    }

    voar() {
        if (!this.estaVoando) {
            this.estaVoando = true;
        }
        return `${this.nome} está voando pelo espaço 🚀`;
    }

    pousar() {
        if (this.estaVoando) {
            this.estaVoando = false;
        }
    }
}


// Objeto (instanciando ou transformando  em algo da vida real)

const minhaNave = new NaveEspacial('Millennium Falcon');
const navinha = new NaveEspacial('X-Wing');

console.log(minhaNave);
console.log(minhaNave.voar());

console.log('.......');
console.log(navinha.voar());

console.log(`Está voando? ${minhaNave.estaVoando ? 'Sim' : 'Não'}`);
