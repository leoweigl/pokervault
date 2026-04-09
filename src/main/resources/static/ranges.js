const cards = [
    {name: 'Ace', symbol: 'A'},
    {name: 'King', symbol: 'K'},
    {name: 'Queen', symbol: 'Q'},
    {name: 'Jack', symbol: 'J'},
    {name: 'Ten', symbol: 'T'},
    {name: 'Nine', symbol: '9'},
    {name: 'Eight', symbol: '8'},
    {name: 'Seven', symbol: '7'},
    {name: 'Six', symbol: '6'},
    {name: 'Five', symbol: '5'},
    {name: 'Four', symbol: '4'},
    {name: 'Trey', symbol: '3'},
    {name: 'Deuce', symbol: '2'}
];
let allRanges = {};
let currentPosition = "UTG";
const states = [null, "raise", "call", "fold"];
const positions = [
    "UTG",
    "UTG1",
    "UTG2",
    "LJ",
    "HJ",
    "CO",
    "BTN",
    "SB",
    "BB"
]
const handPercentage = 100 / 169;

updatePositionOptions();
buildAllRanges();
drawTable();
renderClassList();
document.querySelector('#table').addEventListener("click", (e) => {
    if (!e.target.dataset.hand) return;

    const hand = e.target.dataset.hand;
    let state = states[(states.indexOf(allRanges[currentPosition][hand]) + 1) % states.length];
    allRanges[currentPosition][hand] = state;

    states.filter(s => s !== null).forEach(s2 => {
        e.target.classList.remove(s2);
    });
    if(state !== null){
        e.target.classList.add(state);
    }
    updatePercent();
});
document.querySelector('#position').addEventListener("change", (e) => {
    currentPosition = e.target.value;
    renderClassList();

});
document.querySelector('#saveRange').addEventListener("click", () => saveRange(currentPosition, true));
document.querySelector('#loadRange').addEventListener("click", () => loadRange(currentPosition, true));
document.querySelector('#saveAllRanges').addEventListener("click", saveAllRanges);
document.querySelector('#loadAllRanges').addEventListener("click", loadAllRanges);

async function saveRange(p, showFeedback){
    const range = JSON.stringify(allRanges[p]);
    try{
        const response = await fetch('/api/ranges', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ "position": p, "rangeData": range})
        });
        if(!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }else if(showFeedback){
            showMsg(`Successfully saved Range for ${p}`, false);
        }
    } catch (err){
        if (showFeedback) showMsg(err, true);
        else throw err;
    }
}

async function saveAllRanges(){
    const results= await Promise.allSettled(positions.map(p => saveRange(p, false)));
    const failed = results.filter(r => r.status === 'rejected').length;
    if (failed > 0){
        showMsg(`Failed to save ${failed} of ${positions.length} ranges`, true);
    }else{
        showMsg('Successfully saved all ranges', false);
    }
}

function showMsg(msg, error){
    const e1 = document.querySelector('#rangeMsg');
    if(error){
        e1.textContent = 'Error: ' + msg;
        e1.classList.add('error-msg');
    }else{
        e1.textContent = msg;
        e1.classList.add('success-msg');
    }
    e1.classList.add('visible');
    setTimeout(() => {
        e1.classList.remove('visible');
        e1.classList.remove('error-msg');
        e1.classList.remove('success-msg');
    }, 10000);
}

async function loadRange(p, render){
    try{
        const response = await fetch(`/api/ranges/${p}`, {
            method: 'GET'
        });
        if(response.ok){
            const text = await response.text();
            allRanges[p] = JSON.parse(text);
            if(render) renderClassList();
        }else if(response.status === 404){
            showMsg('No saved range found for ' + p, true);
        }
    }catch(err){
        showMsg(err, true);
    }
}

async function loadAllRanges(){
    await Promise.all(positions.map(p => loadRange(p, false)));
    renderClassList();
}

function renderClassList(){
    document.querySelectorAll('[data-hand]').forEach(td => {
        const hand = td.dataset.hand;
        states.filter(s => s !== null).forEach(s2 => {
            td.classList.remove(s2);
        });
        const state = allRanges[currentPosition][hand];
        if(state !== null){
            td.classList.add(state);
        }
    });
    updatePercent();
}

function drawTable(){
    document.querySelector('#table').innerHTML = "";
    cards.forEach(c => {
        document.querySelector('#table').innerHTML += `<tr id='tr_${c.symbol}'></tr>`;
        cards.forEach(d => {
            let td = {};

            if (cards.indexOf(c) === cards.indexOf(d)) {
                td.symbol = c.symbol + d.symbol;
                td.class = "pairs";
            }else{
                if (cards.indexOf(c) < cards.indexOf(d)){
                    td.symbol = c.symbol + d.symbol + "s";
                    td.class = "suited";
                }else {
                    td.symbol = d.symbol + c.symbol + "o";
                    td.class = "offsuit";
                }
            }
            initializeStates(td.symbol);
            td.content = `<td class="${td.class}" data-hand="${td.symbol}">${td.symbol}</td>`;
            document.querySelector(`#tr_${c.symbol}`).innerHTML += td.content;
        })
    });
}

function updatePositionOptions() {
    document.querySelector('#position').innerHTML = "";
    positions.forEach(p => {
        document.querySelector('#position').innerHTML += `
            <option id="option_${p}" value="${p}">${p}</option>`;
    });
}

function buildAllRanges(){
    positions.forEach(p => {
       allRanges[p] = {};
    });
}

function initializeStates(symbol){
    positions.forEach(p => {
        allRanges[p][symbol] = null;
    })
}

function updatePercent(){
    let percentage = 0;
    Object.values(allRanges[currentPosition]).forEach(s => {
        if (s !== null && s !== "fold"){
            percentage += handPercentage;
        }
    });
    document.querySelector('#rangePercent').textContent = percentage.toFixed(2) + " %";
}