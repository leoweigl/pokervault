'use strict';

let allData = [];
let bankrollChart = null;
let sessionProfitChart = null;

fetch('/api/sessions/statistics')
    .then(response => response.json())
    .then(data => {
        allData = data;
        updateView(allData);
    });

document.getElementById('bankroll-time-filter').addEventListener('change', event => updateFiltered(event, createBankrollChart));
document.getElementById('session-time-filter').addEventListener('change', event => updateFiltered(event, createSessionProfitChart));
document.getElementById('statistics-time-filter').addEventListener('change', event => updateFiltered(event, calculateDetailedStats));

function updateFiltered(event, chartFunction){
    const days = event.target.value;
    const filteredData = filterByDays(allData, days);
    chartFunction(filteredData);
}

function filterByDays(data, days){
    if (days === 'all'){
        return data;
    }

    const filterDate = new Date();
    filterDate.setDate(filterDate.getDate() - parseInt(days));

    return data.filter(session => {
        const sessionDate = new Date(session.date);
        return sessionDate >= filterDate;
    })
}

function createBankrollChart(data) {
    if (bankrollChart) {
        bankrollChart.destroy();
    }

    const ctx = document.getElementById('bankrollChart').getContext('2d');

    const labels = data.map(d => d.date);
    const profits = data.map(d => d.cumulativeProfit);

    bankrollChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Cumulative Profit',
                data: profits,

                borderColor: '#4946ff',
                backgroundColor: 'rgba(73,70,255,0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.3,
                pointBackgroundColor: '#4946ff',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            layout: {
                padding: 20
            }
        }
    });
}

function createSessionProfitChart(data) {
    if (sessionProfitChart) {
        sessionProfitChart.destroy();
    }

    const ctx = document.getElementById('sessionProfitChart').getContext('2d');

    const labels = data.map(d => d.date);
    const profits = data.map(d => d.sessionProfit);

    sessionProfitChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Session Profit',
                data: profits,
                backgroundColor: profits.map(p => p >= 0 ? 'rgba(0,255,128,0.6)' : 'rgba(239,0,80,0.6)'),
                borderColor: profits.map(p => p>= 0 ? '#00ff80' : '#ef0050'),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            layout: {
                padding: 20
            }
        },
    });
}

function calculateDetailedStats(data){
    const profits = data.map(d => d.sessionProfit);

    const bestSession = Math.max(...profits);
    const worstSession = Math.min(...profits);

    let winningSessions=0, losingSessions=0;
    let winningStreak=0, losingStreak=0;

    for (let p of profits){
        if (p > 0){
            winningSessions++;
            if (winningSessions > winningStreak){
                winningStreak = winningSessions;
            }
            losingSessions = 0;
        }else if (p < 0){
            losingSessions++;
            if (losingSessions > losingStreak){
                losingStreak = losingSessions;
            }
            winningSessions = 0;
        }
    }

    const sum = profits.reduce((acc, val) => acc + val, 0);
    const averageProfit = sum / profits.length;

    document.getElementById('bestSession').textContent = `${bestSession.toFixed(2)} $`;
    document.getElementById('worstSession').textContent = `${worstSession.toFixed(2)} $`;
    document.getElementById('winningStreak').textContent = `${winningStreak} in a row`;
    document.getElementById('losingStreak').textContent = `${losingStreak} in a row`;
    document.getElementById('averageProfit').textContent = `${averageProfit.toFixed(2)} $`;
}

function updateView(data){
    createBankrollChart(data);
    createSessionProfitChart(data);
    calculateDetailedStats(data);
}