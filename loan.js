function calculateLoan() {
    const loanAmount = parseFloat(document.getElementById('loan-amount').value);
    const annualRate = parseFloat(document.getElementById('interest-rate').value);
    const loanTerm = parseFloat(document.getElementById('loan-term').value);
    
    if (isNaN(loanAmount) || isNaN(annualRate) || isNaN(loanTerm) || 
        loanAmount <= 0 || annualRate < 0 || loanTerm <= 0) {
        alert('Please enter valid values for all fields');
        return;
    }
    
    // Convert annual rate to monthly rate
    const monthlyRate = annualRate / 100 / 12;
    
    // Convert years to months
    const numberOfPayments = loanTerm * 12;
    
    // Calculate monthly payment
    let monthlyPayment;
    
    if (monthlyRate === 0) {
        // No interest case
        monthlyPayment = loanAmount / numberOfPayments;
    } else {
        // Standard amortization formula
        monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                         (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }
    
    // Calculate totals
    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - loanAmount;
    
    // Display results
    const resultDiv = document.getElementById('result');
    document.getElementById('monthly-payment').textContent = formatCurrency(monthlyPayment);
    document.getElementById('total-payment').textContent = formatCurrency(totalPayment);
    document.getElementById('total-interest').textContent = formatCurrency(totalInterest);
    
    resultDiv.style.display = 'block';
}

function formatCurrency(amount) {
    return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Allow Enter key to trigger calculation
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calculateLoan();
    }
});
