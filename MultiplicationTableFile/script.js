function generateTable() {
    const num = parseInt(document.getElementById('numberInput').value);
    const outputDiv = document.getElementById('tableOutput');
    outputDiv.innerHTML = '';

    if (isNaN(num)) {
        outputDiv.innerHTML = 'Please enter a valid number.';
        return;
    }

    for (let i = 1; i <= 10; i++) {
        const result = num * i;
        const line = `${num} x ${i} = ${result}`;
        const p = document.createElement('p');
        p.textContent = line;
        outputDiv.appendChild(p);
    }
}