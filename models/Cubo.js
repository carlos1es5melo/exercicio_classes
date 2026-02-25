class Cubo{
    constructor(aresta = 1 ){
        this.aresta = aresta
    }

    calcularVolume(){
        return this.aresta * this.aresta * this.aresta
    }
}

module.exports = Cubo