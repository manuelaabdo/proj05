let valorDoCarro = Number(prompt("Insira o valor do carro:"))
let formaDePagamento = prompt("Escolha a forma de pagamento (PIX, Crédito [até 24x] ou Financiamento [até 48x])")
let valorFinalPIX = (valorDoCarro)-(valorDoCarro*0.15)
let valorFinalCredito = (valorDoCarro)+(valorDoCarro*0.05)
let valorFinalFinanciamento = (valorDoCarro)+(valorDoCarro*0.2)

if (formaDePagamento == "PIX") {
    alert(`Você tem direito a 15% de desconto. O valor final da compra é R$${valorFinalPIX.toFixed(2)}.`)
} else {
    let parcelas = Number(prompt("Em quantas parcelas o pagamento será realizado?"))
    if (formaDePagamento == "Crédito") {
        alert(`O valor terá um acréscimo de 5% de juros. O valor final da compra é de R$${valorFinalCredito.toFixed(2)} em ${parcelas} parcelas de R$${valorFinalCredito/parcelas}.`)
    } else if (formaDePagamento == "Financiamento") {
        alert(`O valor terá um acréscimo de 20% de juros. O valor final da compra é R$${valorFinalFinanciamento.toFixed(2)} em ${parcelas} parcelas de R$${valorFinalFinanciamento/parcelas}.`)
    }
}
