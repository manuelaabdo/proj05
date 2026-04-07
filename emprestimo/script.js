let salario = Number(prompt("Insira o valor de seu salário:"))
let valorEmprestimo = Number(prompt("Qual o valor da parcela que deseja pagar?"))

if (valorEmprestimo > (salario*0.3)) {
    alert("Empréstimo negado: parcela muito alta.")
} else {
    alert("Empréstimo pré-aprovado.")
}
