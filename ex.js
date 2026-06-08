let nul = Number(prompt(`Digite algum número`))

console.log(nul)

for (let valor = 1; valor <= 10; valor = valor + 1) {
    let resultado = nul * valor
    console.log(`${nul} X ${valor} = ${resultado} `)
}