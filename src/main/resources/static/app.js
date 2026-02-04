loadStats();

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
        loadStats();
        document.getElementById('result').textContent = JSON.stringify(result, null, 2);
    } catch (err) {
        document.getElementById('result').textContent = 'Error: ' + err;
    }
});

async function loadStats() {
    try {
        const statsResponse = await fetch('/api/sessions/stats', {});
        const statsResult = await statsResponse.json();
        document.getElementById('stats').textContent = JSON.stringify(statsResult, null, 2);
    } catch (err) {
        document.getElementById('stats').textContent = 'Error: ' + err;
    }
}