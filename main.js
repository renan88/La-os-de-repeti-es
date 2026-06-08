let nota = Number(prompt(`Digite sua Média em matematica.`));
let nota2 = Number(prompt(`Digite sua Média em Português.`));
let nota3 = Number(prompt(`Digite sua Média em Ciências.`));
let nota4 = Number(prompt(`Digite sua Média em Geografia.`));
let media = (nota + nota2 + nota3 + nota4) / 4;

alert(`Sua média é ${media}`)
if (media > 7) {
    alert(`Aprovado`)

} else if (media > 6.9) {
    alert(`Pode ser aprovado pelo conselho`)

} else {
    alert("Reprovado")
}