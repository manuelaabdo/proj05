let idade = Number(prompt("Qual a sua idade?"))
let estudante = prompt("Você é estudante? (sim ou não)")

if (idade < 12 || idade > 60 || estudante == "sim") {
    alert("Você tem direito à meia entrada. O valor do ingresso é de R$20,00.")
} else { 
    alert("Você não tem direito à meia entrada. O valor do ingresso é de R$40,00.")
}