'use strict';

fetch('/api/sessions/statistics')
    .then(response => response.json())
    .then(data => {
        createBankrollChart(data);
        createSessionProfitChart(data);
    });

function createBankrollChart(data) {
    const ctx = document.getElementById('bankrollChart').getContext('2d');

    const labels = data.map(d => d.date);
    const profits = data.map(d => d.cumulativeProfit);

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Cumulative Profit',
                data: profits
            }]
        }
    });
}

function createSessionProfitChart(data) {
    const ctx = document.getElementById('sessionProfitChart').getContext('2d');

    const labels = data.map(d => d.date);
    const profits = data.map(d => d.sessionProfit);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Session Profit',
                data: profits
            }]
        }
    });
}