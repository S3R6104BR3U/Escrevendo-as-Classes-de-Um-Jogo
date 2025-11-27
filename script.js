class Heroi {
    constructor(nome, idade, tipo, sexo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
        this.sexo = sexo;

        this.artigoDefinido = this.sexo === 'm' ? 'o' : 'a'
        this.artigoIndefinido = this.sexo === 'm' ? 'um' : 'uma'
    }
    

    atacar() {
        let ataque;
        

        if (this.tipo === 'mago' || this.tipo === 'maga') {
            ataque = 'magia'
        } else if(this.tipo === 'guerreiro' || this.tipo === 'guerreira') {
            ataque = 'espada'
        } else if(this.tipo === 'monge' || this.tipo === 'monja') {
            ataque = 'artes marciais'
        } else if(this.tipo === 'ninja' || this.tipo === 'kunoichi') {
            ataque = 'shuriken'
        } else if(this.tipo === 'arqueiro' || this.tipo === 'arqueira') {
            ataque = 'flecha'
        } else {
            this.tipo = 'Combatente'
            this.nome = 'Misterioso'
            ataque = 'arma desconhecida'
        }

               console.log(`${this.artigoDefinido.toUpperCase()} ${this.tipo} ${this.nome} atacou usando ${ataque}`)
    }

    apresentar() {
        console.log(`Olá! Meu nome é ${this.nome}, tenho ${this.idade} anos e sou ${this.artigoIndefinido} ${this.tipo}`)
    }
}

const sergio = new Heroi('Sergio', 37, 'mago', 'm')
const leon = new Heroi('Leon', 26, 'guerreiro', 'm')
const neo = new Heroi('Neo', 28, 'monge', 'm')
const naruto = new Heroi('Naruto', 22, 'ninja', 'm')
const hinata = new Heroi('Hinata', 21, 'kunoichi', 'f')
const alissa = new Heroi('Alissa', 20, 'arqueira', 'f')
const rock = new Heroi('Rock', 18, 'guerreiro', 'm')


sergio.atacar()
leon.atacar()
neo.atacar()
naruto.atacar()
hinata.atacar()
alissa.atacar()
rock.atacar()

sergio.apresentar()
leon.apresentar()
neo.apresentar()
naruto.apresentar()
hinata.apresentar()
alissa.apresentar()
rock.apresentar()
