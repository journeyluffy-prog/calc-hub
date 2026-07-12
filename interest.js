function calculateInterest() {
    const principal = parseFloat(document.getElementById('principal').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const time = parseFloat(document.getElementById('time').value);
    const compound = parseInt(document.getElementById('compound').value);

    if (isNaN(principal) || isNaN(rate) || isNaN(time) || principal <= 0 || rate <= 0 || time <= 0) {
        alert('Please enter valid positive values');
        return;
    }

    const simpleInterest = principal * (rate / 100) * time;
    const totalSimple = principal + simpleInterest;

    const compoundInterest = principal * Math.pow(1 + (rate / 100) / compound, compound * time) - principal;
    const totalCompound = principal + compoundInterest;

    document.getElementById('simple-interest').textContent = formatCurrency(simpleInterest);
    document.getElementById('compound-interest').textContent = formatCurrency(compoundInterest);
    document.getElementById('total-simple').textContent = formatCurrency(totalSimple);
    document.getElementById('total-compound').textContent = formatCurrency(totalCompound);

    document.getElementById('result').style.display = 'block';
}

function formatCurrency(amount) {
    return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calculateInterest();
    }
});
