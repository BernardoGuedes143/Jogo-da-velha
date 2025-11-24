let despesas =JSON.parse(localStorage.getItem("despesas")) || []

    atualizarLista(despesas);
    filtrarLista();
    removerFiltros();

const botaoAdcionar = document.getElementById("botaoAdicionar")
botaoAdcionar.addEventListener("click", function (event) {

    let input = document.getElementById("tipo")
    let input2 = document.getElementById("preço")
    let input3 = document.getElementById("categoria")

    let novoObjeto = {
        tipo: input.value,
        valor: parseFloat(input2.value),
        categoria: input3.value,
        data: new Date().toLocaleDateString("pt-BR")
    }
    
    if(input.value==""||input2.value==""|| input3.value==""){
        
        return
    }

    despesas.push(novoObjeto)
    salvarDespesas();
    atualizarLista(despesas);
    filtrarLista();
    removerFiltros();
})
function atualizarLista(despesas) {
    let listaDeDespesas = document.getElementById("despesas")
    listaDeDespesas.innerHTML = ""

    despesas.forEach((item, indice) => {
        let despesa = document.createElement("li")
        despesa.innerHTML = "Tipo: " + item.tipo + "<br>" + "Valor: " + item.valor.toFixed(2) + "<br>" + "Categoria: " + item.categoria + "<br>" + "Data: " + item.data + "<br>"
        const botaoRemover = document.createElement("button")
        botaoRemover.innerText = "Remover"
        botaoRemover.addEventListener("click", function (event) {
            despesas.splice(indice, 1)
            despesa.remove();
            atualizarLista(despesas);
        })
        despesa.appendChild(botaoRemover)
        listaDeDespesas.appendChild(despesa)
    })

    let p = document.getElementById("total")
    let total = despesas.reduce((acumulador, valorAtual) => acumulador + valorAtual.valor, 0)
    p.textContent = "Total: " + total.toFixed(2)

}

function filtrarLista() {
    const botaoFiltrar = document.getElementById("filtrar")

    botaoFiltrar.addEventListener("click", function () {
       let seletor = document.getElementById("seletor")
       const novoArrayDespesas = despesas.filter( despesa => despesa.categoria===seletor.value)
       atualizarLista(novoArrayDespesas);
    })
}

function removerFiltros(){
    const botaoRemoverFiltros = document.getElementById("botaoRemoverFiltros")
    botaoRemoverFiltros.addEventListener("click", function(){
        atualizarLista(despesas);
    })
}

function salvarDespesas(){
    localStorage.setItem("despesas", JSON.stringify(despesas))
}

const botaoLimparArmazenamento = document.getElementById("limpar")
botaoLimparArmazenamento.addEventListener("click", function(){
    localStorage.clear();
})