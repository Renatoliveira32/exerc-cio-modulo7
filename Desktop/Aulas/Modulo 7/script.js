(function () {
    const form = document.getElementById('validationForm');
    const campoA = document.getElementById('campoA');
    const campoB = document.getElementById('campoB');
    const output = document.getElementById('output');

    function clearMessage() {
        output.innerHTML = '';
        output.className = '';
    }

    function showMessage(text, type) {
        output.textContent = text;
        output.className = 'message ' + (type === 'success' ? 'success' : 'error');
    }

    form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        clearMessage();


        const aVal = campoA.value === '' ? NaN : Number(campoA.value);
        const bVal = campoB.value === '' ? NaN : Number(campoB.value);


        if (Number.isNaN(aVal) || Number.isNaN(bVal)) {
            showMessage('Por favor preencha ambos os campos com números.', 'error');
            return;
        }

        if (bVal > aVal) {
            showMessage('Formulário válido: Campo B é maior que Campo A. ✅', 'success');
        } else {
            showMessage('Formulário inválido: Campo B precisa ser maior que Campo A. ❌', 'error');
        }
    });
})();