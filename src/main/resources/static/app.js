async function loadStats() {
    try {
        const statsResponse = await fetch('/api/sessions/stats');
        const statsResult = await statsResponse.json();

        document.getElementById('totalSessions').textContent = statsResult.totalSessions;

        const totalProfitLabel = document.getElementById('totalProfit');
        document.getElementById('totalProfit').textContent = `${round(statsResult.totalProfit)} $`;
        colorProfit(statsResult.totalProfit, totalProfitLabel);

        const displayWinRate = statsResult.winRate * 100;
        document.getElementById('winRate').textContent = `${round(displayWinRate)} %`;
    } catch (err) {
        document.getElementById('statsError').textContent = 'Error: ' + err;
    }
}

async function loadHistory(){
    try {
        const historyResponse = await fetch('api/sessions');
        const historyResult = await historyResponse.json();

        const table = document.getElementById('historyTableBody');
        table.innerHTML = "";

        for (let r of historyResult){
            let sessionDateText = new Date(r.sessionDate).toLocaleString("de-DE", {
                dateStyle: 'short',
                timeStyle: 'short'
            });
            table.innerHTML +=
                `<tr>
                    <td>${sessionDateText}</td>
                    <td>${r.gameType}</td>
                    <td>${round(r.buyIn)} $</td>
                    <td>${round(r.cashOut)} $</td>
                    <td>${round(r.profit)} $</td>
                </tr>`
        }
    } catch (err) {
        document.getElementById('historyError').textContent = 'Error: ' + err;
    }
}

function round(number){
    if (number !== 0){
        return Math.round(number*100)/100;
    }
    return 0;
}

function colorProfit(profit, labelId){
    labelId.classList.remove("win", "loss", "breakeven");
    if (profit > 0){
        labelId.classList.add("win");
    }else if(profit < 0){
        labelId.classList.add("loss");
    }else{
        labelId.classList.add("breakeven");
    }
}

document.getElementById('sessionForm').addEventListener('submit', async function(e){
    e.preventDefault();

    const data = {
        sessionDate: document.getElementById('sessionDate').value,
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

        let sessionDateText = new Date(result.sessionDate).toLocaleString("de-DE", {
            dateStyle: 'short',
            timeStyle: 'short'
        });

        document.getElementById('sessionDateResult').textContent = sessionDateText;
        document.getElementById('gameTypeResult').textContent = result.gameType;
        document.getElementById('buyInResult').textContent = `${round(result.buyIn)} $`;
        document.getElementById('cashOutResult').textContent = `${round(result.cashOut)} $`;

        const profitLabel = document.getElementById('profitResult');
        document.getElementById('profitResult').textContent = `${round(result.profit)} $`;
        colorProfit(result.profit, profitLabel);

        loadStats();
        loadHistory();
    } catch (err) {
        document.getElementById('resultError').textContent = 'Error: ' + err;
    }
});

loadStats();
loadHistory();

document.addEventListener('DOMContentLoaded', function () {
    const now = new Date();
    const dateTimeLocal = now.toISOString().slice(0, 16);
    document.getElementById('sessionDate').value = dateTimeLocal;
});