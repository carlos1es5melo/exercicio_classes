class Cilindro{
    constructor(raio = 1,altura = 1){
        this.raio = raio
        this.altura = altura
    }

    calcularVolume(){
        return Math.PI * this.raio * this.raio * this.altura
    }
}

module.exports = Cilindro