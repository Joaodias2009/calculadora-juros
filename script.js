function calcular() {
    const capital = parseFloat(document.getElementById('capital').value);
    const taxa = parseFloat(document.getElementById('taxa').value);
    const tempo = parseFloat(document.getElementById('tempo').value);
    const tipo = document.getElementById('tipo').value;
    const resultadoDiv = document.getElementById('resultado');

    if (!capital || !taxa || !tempo) {
        resultadoDiv.innerHTML = '<p style="color: #ff6b6b;">Preencha todos os campos!</p>';
        return;
    }

    let resultado;

    if (tipo === 'simples') {
        // Juros Simples: J = C * i * t
        resultado = capital + (capital * taxa / 100 * tempo);
    } else {
        // Juros Compostos: M = C * (1 + i)^t
        resultado = capital * Math.pow(1 + taxa / 100, tempo);
    }

    resultadoDiv.innerHTML = `<strong>Resultado: R$ ${resultado.toFixed(2)}</strong>`;
}

function limparCampos() {
    document.getElementById('capital').value = '';
    document.getElementById('taxa').value = '';
    document.getElementById('tempo').value = '';
    document.getElementById('tipo').value = 'simples';
    document.getElementById('resultado').innerHTML = '';
}
