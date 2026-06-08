let numeroCerto = 7
let tentativas = 3

while (tentativa >= 1) {
    let resposta = prompt(`tente descobrir o número secreto: Número de tentativas: ${tentativas}`)
    if (resposta == numeroCerto) {
        alert(`Parabéns você acertou o número secreto !!!`)
        break /*O yago me ajudou*/
    }
    tentativas = tentativas - 1
}
if(tentativas <1){
    alert(`Não foi dessa vez...`)
}
alert(`Bom jogo`)