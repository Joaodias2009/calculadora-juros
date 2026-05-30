function calcular() {
    let capital = Number(document.getElementById("capital").value);
    let taxa = Number(document.getElementById("taxa").value) / 100;
    let tempo = Number(document.getElementById("tempo").value);
    console.log(capital)
    let montante = capital * (1 + taxa) ** tempo;
    let tipo = document.getElementById("tipo").value;
    
    if (tipo === "simples") {
        montante = capital * (1 + taxa * tempo);
    }else if (tipo === "composto") {
        montante = capital * (1 + taxa) ** tempo;
    }
    
    document.getElementById("resultado").innerHTML = "O montante acumulado é: " + montante.toFixed(2); 
    
    
}
function limparCampos() {
    document.getElementById("capital").value = "";
    document.getElementById("taxa").value = "";
    document.getElementById("tempo").value = "";
    document.getElementById("tipo").selectedIndex = 0;

}
