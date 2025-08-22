//sorveteria Qcalor
let sabor = Number(prompt("Digite o código do sabor escolhido"))

//condicional
// if(sabor === 1){
//     console.log("Chocolate")
// } else if(sabor === 2){
//     console.log("Morango")
// }else{
//     console.log("Código inválido")
// }

//testando grandes condicionais com teste simples 
switch (sabor) {
    case 1:
        console.log('chocolate')
        break;
    case 2:
        console.log('morango')
        break;
    case 3:
        console.log('baunilha')
        break;
    case 4:
        console.log('chocolate com menta')
        break;
    case 5:
        console.log('goiaba')
        break;
    default:
        console.log('código inválido')
        break;
}

//vários case - um resultado
let dia = prompt("Que dia é hoje")

switch (dia) {
    case "segunda":
    case "terça":
    case "quarta":
    case "quinta":
    case "sexta":
        console.log("Tem aula")
        break;
    case "sabado":
    case "domingo":
        console.log("NÃO tem aula")
        break;
    default:
        console.log("Dia inválido")
        break;
}