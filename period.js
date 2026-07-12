function calculatePeriod() {
    const lastPeriodInput = document.getElementById('last-period').value;
    const cycleLength = parseInt(document.getElementById('cycle-length').value);
    const periodLength = parseInt(document.getElementById('period-length').value);

    if (!lastPeriodInput) {
        alert('Please select the first day of your last period');
        return;
    }

    if (isNaN(cycleLength) || cycleLength < 20 || cycleLength > 45) {
        alert('Please enter a valid cycle length (20-45 days)');
        return;
    }

    if (isNaN(periodLength) || periodLength < 2 || periodLength > 10) {
        alert('Please enter a valid period length (2-10 days)');
        return;
    }

    const lastPeriod = new Date(lastPeriodInput);

    // Next period start
    const nextPeriodStart = new Date(lastPeriod);
    nextPeriodStart.setDate(nextPeriodStart.getDate() + cycleLength);

    // Next period end
    const nextPeriodEnd = new Date(nextPeriodStart);
    nextPeriodEnd.setDate(nextPeriodEnd.getDate() + periodLength - 1);

    // Ovulation day (typically 14 days before next period)
    const ovulationDay = new Date(lastPeriod);
    ovulationDay.setDate(ovulationDay.getDate() + cycleLength - 14);

    // Fertile window (5 days before ovulation + ovulation day)
    const fertileStart = new Date(ovulationDay);
    fertileStart.setDate(fertileStart.getDate() - 5);
    const fertileEnd = new Date(ovulationDay);

    // PMS typically starts 1-2 weeks before period
    const pmsStart = new Date(nextPeriodStart);
    pmsStart.setDate(pmsStart.getDate() - 14);

    // Current cycle day
    const today = new Date();
    const daysSinceLastPeriod = Math.floor((today - lastPeriod) / (1000 * 60 * 60 * 24));
    const cycleDay = (daysSinceLastPeriod % cycleLength) + 1;

    // Format dates
    const options = { month: 'short', day: 'numeric' };
    const fullOptions = { month: 'short', day: 'numeric', year: 'numeric' };

    document.getElementById('next-period').textContent = nextPeriodStart.toLocaleDateString('en-US', fullOptions);
    document.getElementById('next-period-end').textContent = nextPeriodEnd.toLocaleDateString('en-US', options);
    document.getElementById('ovulation-day').textContent = ovulationDay.toLocaleDateString('en-US', fullOptions);
    document.getElementById('fertile-window').textContent =
        fertileStart.toLocaleDateString('en-US', options) + ' - ' + fertileEnd.toLocaleDateString('en-US', options);
    document.getElementById('pms-start').textContent = pmsStart.toLocaleDateString('en-US', options);
    document.getElementById('cycle-day').textContent = 'Day ' + cycleDay + ' of ' + cycleLength;

    document.getElementById('result').style.display = 'block';
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calculatePeriod();
    }
});
