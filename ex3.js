let assinatura = prompt("Digite o tipo de assitanura que deseja:")
switch (assinatura) {
    case 'basic':
        console.log("Acesso a filmes e séries em qualidade padrão")
        break;
    case' premium':
        console.log("Acesso  a filmes e séries  e HD e 2 telas simultâneas")
        break;
    case 'gold':
        console.log("Acesso a filmes e séries em 4K, 4 telas e conteúdo exclusivo")
        break;
    default:
        console.log("Tipo de assinatura  não reconhecido")
        break;
}