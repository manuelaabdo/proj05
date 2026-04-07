let valorDaCompra = Number(prompt("Insira o valor final da compra:"))

if (valorDaCompra >= 50) {
    let cartaoFidelidade = prompt("Tem cartão fidelidade? (Sim ou Não)")
    if (cartaoFidelidade === "Sim") {
        alert(`Você tem direito a 10% de desconto :) O valor final da sua compra é de R$${(valorDaCompra - (valorDaCompra * 0.1)).toFixed(2)}`)
    } else {
        alert("Você ganhou um cookie de brinde! :)")
    }
}

