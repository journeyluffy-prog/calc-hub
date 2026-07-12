function calculateMortgage() {
    const homePrice = parseFloat(document.getElementById('home-price').value);
    const downPayment = parseFloat(document.getElementById('down-payment').value);
    const annualRate = parseFloat(document.getElementById('interest-rate').value);
    const loanTerm = parseFloat(document.getElementById('loan-term').value);

    if (isNaN(homePrice) || isNaN(downPayment) || isNaN(annualRate) || isNaN(loanTerm)) {
        alert('Please enter valid values for all fields');
        return;
    }

    if (downPayment >= homePrice) {
        alert('Down payment must be less than home price');
        return;
    }

    const loanAmount = homePrice - downPayment;
    const monthlyRate = annualRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    let monthlyPayment;
    if (monthlyRate === 0) {
        monthlyPayment = loanAmount / numberOfPayments;
    } else {
        monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
                         (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }

    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - loanAmount;

    document.getElementById('monthly-payment').textContent = formatCurrency(monthlyPayment);
    document.getElementById('loan-amount').textContent = formatCurrency(loanAmount);
    document.getElementById('total-interest').textContent = formatCurrency(totalInterest);
    document.getElementById('total-cost').textContent = formatCurrency(totalPayment);

    // Amortization schedule (first 12 months)
    let balance = loanAmount;
    const tbody = document.getElementById('amortization-body');
    tbody.innerHTML = '';

    for (let month = 1; month <= 12 && month <= numberOfPayments; month++) {
        const interestPayment = balance * monthlyRate;
        const principalPayment = monthlyPayment - interestPayment;
        balance -= principalPayment;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${month}</td>
            <td>${formatCurrency(monthlyPayment)}</td>
            <td>${formatCurrency(principalPayment)}</td>
            <td>${formatCurrency(interestPayment)}</td>
            <td>${formatCurrency(Math.max(0, balance))}</td>
        `;
        tbody.appendChild(row);
    }

    document.getElementById('result').style.display = 'block';
}

function formatCurrency(amount) {
    return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calculateMortgage();
    }
});
