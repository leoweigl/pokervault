document.getElementById('sessionForm').addEventListener('submit', async function(e){
    e.preventDefault();

    const data = {
        gameType: document.getElementById('gameType').value,
        buyIn: parseFloat(document.getElementById('buyIn').value),
        cashOut: parseFloat(document.getElementById('cashOut').value)
    };

    try {
        const response = await fetch('/api/sessions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        document.getElementById('result').textContent = JSON.stringify(result, null, 2);
    } catch (err) {
        document.getElementById('result').textContent = 'Error: ' + err;
    }
});