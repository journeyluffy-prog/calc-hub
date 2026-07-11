function toggleUnits() {
    const unit = document.getElementById('unit').value;
    const metricInputs = document.getElementById('metric-inputs');
    const imperialInputs = document.getElementById('imperial-inputs');
    
    if (unit === 'metric') {
        metricInputs.style.display = 'block';
        imperialInputs.style.display = 'none';
    } else {
        metricInputs.style.display = 'none';
        imperialInputs.style.display = 'block';
    }
}

function calculateBMI() {
    const unit = document.getElementById('unit').value;
    let weight, height;
    
    if (unit === 'metric') {
        weight = parseFloat(document.getElementById('weight-kg').value);
        height = parseFloat(document.getElementById('height-cm').value);
        
        if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
            alert('Please enter valid weight and height values');
            return;
        }
        
        // Convert height to meters
        height = height / 100;
    } else {
        weight = parseFloat(document.getElementById('weight-lbs').value);
        const feet = parseFloat(document.getElementById('height-ft').value) || 0;
        const inches = parseFloat(document.getElementById('height-in').value) || 0;
        
        if (isNaN(weight) || weight <= 0 || (feet <= 0 && inches <= 0)) {
            alert('Please enter valid weight and height values');
            return;
        }
        
        // Convert to kg and meters
        weight = weight * 0.453592;
        height = (feet * 12 + inches) * 0.0254;
    }
    
    // Calculate BMI
    const bmi = weight / (height * height);
    const bmiRounded = Math.round(bmi * 10) / 10;
    
    // Display result
    const resultDiv = document.getElementById('result');
    const bmiValue = document.getElementById('bmi-value');
    const bmiCategory = document.getElementById('bmi-category');
    
    bmiValue.textContent = bmiRounded;
    
    // Determine category
    let category = '';
    let categoryClass = '';
    
    if (bmi < 18.5) {
        category = 'Underweight';
        categoryClass = 'bmi-underweight';
    } else if (bmi < 25) {
        category = 'Normal weight';
        categoryClass = 'bmi-normal';
    } else if (bmi < 30) {
        category = 'Overweight';
        categoryClass = 'bmi-overweight';
    } else {
        category = 'Obese';
        categoryClass = 'bmi-obese';
    }
    
    bmiCategory.textContent = category;
    bmiCategory.className = 'bmi-category ' + categoryClass;
    
    resultDiv.style.display = 'block';
}

// Allow Enter key to trigger calculation
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calculateBMI();
    }
});
