let historyResult;
let currentSortColumn = null;
let sortAscending = true;

async function loadStats() {
    try {
        const statsResponse = await fetch('/api/sessions/stats');
        const statsResult = await statsResponse.json();

        document.getElementById('totalSessions').textContent = statsResult.totalSessions;

        const totalProfitLabel = document.getElementById('totalProfit');
        totalProfitLabel.textContent = `${round(statsResult.totalProfit)} $`;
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
        historyResult = await historyResponse.json();
        renderHistory(historyResult);
    } catch (err) {
        document.getElementById('historyError').textContent = 'Error: ' + err;
    }
}

function renderHistory(data){
    const table = document.getElementById('historyTableBody');
    table.innerHTML = "";

    for (let r of data){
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

function sortHistory(sortValue){
    if(sortValue === currentSortColumn){
        sortAscending = !sortAscending;
    }else{
        sortAscending = true;
        currentSortColumn = sortValue;
    }
    let direction = sortAscending ? 1 : -1;

    switch (sortValue){
        case "date":
            historyResult.sort((a, b) => (new Date(a.sessionDate) - new Date(b.sessionDate)) * direction);
            break;
        case "gameType":
            historyResult.sort((a, b) => a.gameType.localeCompare(b.gameType) * direction);
            break;
        case "buyIn":
            historyResult.sort((a, b) => (a.buyIn - b.buyIn) * direction);
            break;
        case "cashOut":
            historyResult.sort((a, b) => (a.cashOut - b.cashOut) * direction);
            break;
        case "profit":
            historyResult.sort((a, b) => (a.profit - b.profit) * direction);
            break;
        default:
            break;
    }
    renderHistory(historyResult);
    updateSortIndicators(currentSortColumn);
}

function updateSortIndicators(sortValue){
    const columns = {
        "date": {id: "dateHead", label: "Date"},
        "gameType": {id: "gameTypeHead", label: "Game Type"},
        "buyIn": {id: "buyInHead", label: "Buy In"},
        "cashOut": {id: "cashOutHead", label: "Cash Out"},
        "profit": {id: "profitHead", label: "Profit"}
    };

    for (let key in columns){
        const t = columns[key];
        if (sortValue === key){
           document.getElementById(t.id).textContent = sortAscending ? t.label + " ▲" : t.label + " ▼";
        }else{
            document.getElementById(t.id).textContent = t.label;
        }
    }
}

document.getElementById('sessionForm').addEventListener('submit', async function(e){
    e.preventDefault();

    const data = {
        sessionDate: document.getElementById('sessionDate').value,
        gameType: document.getElementById('gameType').value.toUpperCase(),
        buyIn: parseFloat(document.getElementById('buyIn').value),
        cashOut: parseFloat(document.getElementById('cashOut').value)
    };

    try {
        const response = await fetch('/api/sessions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if(!response.ok){
            throw new Error(`Server error: ${response.status}`);
        }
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
        profitLabel.textContent = `${round(result.profit)} $`;
        colorProfit(result.profit, profitLabel);

        loadStats();
        loadHistory();
        document.getElementById('sessionForm').reset();
        setCurrentDate();
    } catch (err) {
        document.getElementById('resultError').textContent = 'Error: ' + err;
    }
});

document.getElementById('dateHead').addEventListener('click', ()=>sortHistory("date"));
document.getElementById('gameTypeHead').addEventListener('click', ()=>sortHistory("gameType"));
document.getElementById('buyInHead').addEventListener('click', ()=>sortHistory("buyIn"));
document.getElementById('cashOutHead').addEventListener('click', ()=>sortHistory("cashOut"));
document.getElementById('profitHead').addEventListener('click', ()=>sortHistory("profit"));

document.addEventListener('DOMContentLoaded', () => {
    setCurrentDate()
    loadStats();
    loadHistory();
});

function setCurrentDate(){
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    document.getElementById('sessionDate').value = `${year}-${month}-${day}T${hours}:${minutes}`;
}