class NaveEspacial {
    //Atributos
    nome;
    #estaVoando;

    //Métodos
    constructor(nome) {
        this.nome = nome;
        this.#estaVoando = false;
    }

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
    }

    receberInfo() {
        return this.#estaVoando ?
            'Sim' : 'Não';
       }
}


// Objeto (instanciando ou transformando  em algo da vida real)

const minhaNave = new NaveEspacial('Millennium Falcon');

console.log(minhaNave);
console.log(minhaNave.voar());

console.log("--------")
minhaNave.nome = "Topzeira de nave";
console.log(minhaNave);

console.log('--------');
minhaNave.pousar();
console.log(`Está voando? ${minhaNave.estaVoando ? 'Sim' : 'Não'}`);

console.log('----');
function receberInfo() {}
    return this.#estaVoando ? 'Sim' : 'Não';
