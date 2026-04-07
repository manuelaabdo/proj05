let valorDaCompra = Number(prompt("Insira o valor final da compra:"))
let regiao = prompt("Qual a região de entrega? (sul, sudeste ou outra)")

if (valorDaCompra > 250) { 
    alert(`O frete é grátis! O total a pagar é R$${valorDaCompra}.`)
} else if (regiao == "sul") {
    alert(`O valor do frete é de R$20,00. O total a pagar é R$${valorDaCompra+20}`)
} else if (regiao == "sudeste") {
    alert(`O valor do frete é de R$10,00. O total a pagar é de R$${valorDaCompra+10}`)
} else {
    alert(`O valor do frete é de R$30,00. O total a pagar é de R$${valorDaCompra+30}`)
}