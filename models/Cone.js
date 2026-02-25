class Cone{
    constructor(raio = 1,altura = 1){
        this.raio = raio
        this.altura = altura
    }

    calcularVolume(){
        return 1 / 3 * Math.PI * this.raio * this.raio * this.altura
    }
}

module.exports = Cone