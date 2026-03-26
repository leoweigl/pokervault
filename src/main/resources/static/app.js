let historyResult;
let currentSortColumn = 'dateHead';
let sortAscending = false;
let editing = false;

const columns = {
    "dateHead": "Date",
    "gameTypeHead": "Game Type",
    "buyInHead": "Buy In",
    "cashOutHead": "Cash Out",
    "profitHead": "Profit"
};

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
        applySorting(currentSortColumn);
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
            `<tr data-id="${r.id}">
                    <td class="date-td">${sessionDateText}</td>
                    <td class="text-td">${r.gameType}</td>
                    <td class="currency-td">${round(r.buyIn)} $</td>
                    <td class="currency-td">${round(r.cashOut)} $</td>
                    <td class="currency-td">${round(r.profit)} $</td>
                    <td class="actions-cell">
                        <button class="delete-btn action-button button" data-id="${r.id}">Delete</button>
                    </td>
                    <td class="actions-cell">
                        <button class="edit-btn action-button button" data-id="${r.id}">Edit</button>
                    </td>
                </tr>`;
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
    applySorting(sortValue);
}

function applySorting(sortValue){
    let direction = sortAscending ? 1 : -1;

    switch (sortValue){
        case "dateHead":
            historyResult.sort((a, b) => (new Date(a.sessionDate) - new Date(b.sessionDate)) * direction);
            break;
        case "gameTypeHead":
            historyResult.sort((a, b) => a.gameType.localeCompare(b.gameType) * direction);
            break;
        case "buyInHead":
            historyResult.sort((a, b) => (a.buyIn - b.buyIn) * direction);
            break;
        case "cashOutHead":
            historyResult.sort((a, b) => (a.cashOut - b.cashOut) * direction);
            break;
        case "profitHead":
            historyResult.sort((a, b) => (a.profit - b.profit) * direction);
            break;
        default:
            break;
    }
    renderHistory(historyResult);
    updateSortIndicators(currentSortColumn);
}

function updateSortIndicators(sortValue){
    for (let id in columns){
        const arrow = sortAscending ? " ▲" : " ▼";
        if (sortValue === id){
           document.getElementById(id).innerHTML = columns[id] + ` <span style="visibility:visible">${arrow}</span>`;
        }else{
            document.getElementById(id).innerHTML = columns[id] + ` <span style="visibility:hidden">▲</span>`;
        }
    }
}

document.getElementById('sessionForm').addEventListener('submit', e => saveData(e));
Object.keys(columns).forEach(id => {
    document.getElementById(id).addEventListener('click', () => sortHistory(id));
});

document.addEventListener('DOMContentLoaded', () => {
    setCurrentDate()
    loadStats();
    loadHistory();
    document.getElementById('historyTableBody').addEventListener('click', function(e){
        const deleteBtn = e.target.closest('.delete-btn');
        if(deleteBtn){
            deleteSession(deleteBtn.dataset.id);
            return;
        }

        const editBtn = e.target.closest('.edit-btn');
        if(editBtn){
            const editId = Number(editBtn.dataset.id);
            startEdit(editId);
            return;
        }

        const cancelBtn = e.target.closest('.cancel-btn');
        if (cancelBtn) {
            cancelEdit();
            return;
        }

        const saveBtn = e.target.closest('.save-btn');
        if(saveBtn){
            saveEdit(saveBtn.dataset.id);
        }
    });
});

function setCurrentDate(){
    document.getElementById('sessionDate').value = stringifyDate(new Date());
}
function stringifyDate(date){
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

async function deleteSession(id){
    if(confirm("Do you really wanna delete this Session?")){
        const response = await fetch(`/api/sessions/${id}`, {
            method: 'DELETE'
        });
        if (response.ok){
            loadStats();
            loadHistory();
        }
    }
}

async function saveData(e, id){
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
}

async function saveEdit(id){
    editing = false;
    const row = document.querySelector(`tr[data-id="${id}"]`);
    const data = {
        sessionDate: row.querySelector('.edit-date').value,
        gameType: row.querySelector('.edit-game-type').value.toUpperCase(),
        buyIn: parseFloat(row.querySelector('.edit-buy-in').value),
        cashOut: parseFloat(row.querySelector('.edit-cash-out').value)
    };

    try {
        const response = await fetch(`/api/sessions/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if(!response.ok){
            throw new Error(`Server error: ${response.status}`);
        }
        loadStats();
        loadHistory();
    } catch (err) {
        alert(err);
    }
}

function startEdit(id){
    if(editing){
      cancelEdit();
    }
    let session = historyResult.find(s => s.id === id);
    document.querySelector(`tr[data-id="${id}"]`).classList.add("edit-tr");
    document.querySelector(`tr[data-id="${id}"]`).innerHTML = `
        <td class="date-td"><input type="datetime-local" class="edit-date edit-input" value="${session.sessionDate.slice(0, 16)}"></td>
        <td class="text-td"><input type="text" class="edit-game-type edit-input" value="${session.gameType}"></td>
        <td class="currency-td"><input type="number" class="edit-buy-in edit-input" min="0" step="0.01" value="${session.buyIn}"></td>
        <td class="currency-td"><input type="number" class="edit-cash-out edit-input" min="0" step="0.01" value="${session.cashOut}"></td>
        <td class="passive-cell currency-td">${round(session.profit)} $</td>
        <td class="actions-cell">
            <button class="save-btn action-button button" data-id="${id}">Save</button>
        </td>
        <td class="actions-cell">
            <button class="cancel-btn action-button button" data-id="${id}">Cancel</button>
        </td>`;
    editing = true;
}

function cancelEdit(){
    editing = false;
    renderHistory(historyResult);
}