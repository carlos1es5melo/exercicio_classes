const rl = require('readline-sync')
let opcao = 0
do{
    console.log('|----------------------|')
    console.log('|---- 1 = Cilindro ----|')
    console.log('|---- 2 = Cone --------|')
    console.log('|---- 3 = Cubo --------|')
    console.log('|---- 0 = Sair --------|')
    console.log('|----------------------|')

    opcao = rl.questionInt(`qual a sua opcao?`)

    switch (opcao) {
        case 1:

        const Cilindro = require('./models/Cilindro.js')
        let cilindro = new Cilindro(1,1)
        let volumeCil = cilindro.calcularVolume()
        console.log(`O volume cilindro é ${volumeCil.toFixed(2)}`)

        break;
        case 2:

        const Cone = require('./models/Cone.js')
        let cone = new Cone(1,1)
        let volumeCone = cone.calcularVolume()
        console.log(`O volume do cone é ${volumeCone.toFixed(2)}`)

        break;
        case 3:

        const Cubo = require('./models/Cubo.js')
        let cubo = new Cubo(1,1)
        let volumeCubo = cubo.calcularVolume()
        console.log(`O volume do cubo é ${volumeCubo.toFixed(2)}`)

        break;
        default:
            console.log(`Saindo do programa`);
        break;
    }

}while(opcao !== 0)

console.log('Fim do programa')