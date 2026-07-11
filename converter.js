const conversionData = {
    length: {
        units: ['Meter', 'Kilometer', 'Centimeter', 'Millimeter', 'Mile', 'Yard', 'Foot', 'Inch'],
        base: 'Meter',
        factors: {
            'Meter': 1,
            'Kilometer': 1000,
            'Centimeter': 0.01,
            'Millimeter': 0.001,
            'Mile': 1609.344,
            'Yard': 0.9144,
            'Foot': 0.3048,
            'Inch': 0.0254
        }
    },
    weight: {
        units: ['Kilogram', 'Gram', 'Milligram', 'Pound', 'Ounce', 'Ton'],
        base: 'Kilogram',
        factors: {
            'Kilogram': 1,
            'Gram': 0.001,
            'Milligram': 0.000001,
            'Pound': 0.453592,
            'Ounce': 0.0283495,
            'Ton': 907.185
        }
    },
    temperature: {
        units: ['Celsius', 'Fahrenheit', 'Kelvin'],
        special: true
    },
    volume: {
        units: ['Liter', 'Milliliter', 'Gallon', 'Quart', 'Pint', 'Cup', 'Fluid Ounce'],
        base: 'Liter',
        factors: {
            'Liter': 1,
            'Milliliter': 0.001,
            'Gallon': 3.78541,
            'Quart': 0.946353,
            'Pint': 0.473176,
            'Cup': 0.236588,
            'Fluid Ounce': 0.0295735
        }
    },
    area: {
        units: ['Square Meter', 'Square Kilometer', 'Square Mile', 'Square Yard', 'Square Foot', 'Acre', 'Hectare'],
        base: 'Square Meter',
        factors: {
            'Square Meter': 1,
            'Square Kilometer': 1000000,
            'Square Mile': 2589988.11,
            'Square Yard': 0.836127,
            'Square Foot': 0.092903,
            'Acre': 4046.86,
            'Hectare': 10000
        }
    },
    speed: {
        units: ['Meter/Second', 'Kilometer/Hour', 'Mile/Hour', 'Knot'],
        base: 'Meter/Second',
        factors: {
            'Meter/Second': 1,
            'Kilometer/Hour': 0.277778,
            'Mile/Hour': 0.44704,
            'Knot': 0.514444
        }
    }
};

function updateUnits() {
    const category = document.getElementById('category').value;
    const fromUnit = document.getElementById('from-unit');
    const toUnit = document.getElementById('to-unit');
    
    const units = conversionData[category].units;
    
    fromUnit.innerHTML = '';
    toUnit.innerHTML = '';
    
    units.forEach((unit, index) => {
        fromUnit.innerHTML += `<option value="${unit}">${unit}</option>`;
        toUnit.innerHTML += `<option value="${unit}" ${index === 1 ? 'selected' : ''}>${unit}</option>`;
    });
}

function convert() {
    const category = document.getElementById('category').value;
    const fromValue = parseFloat(document.getElementById('from-value').value);
    const fromUnit = document.getElementById('from-unit').value;
    const toUnit = document.getElementById('to-unit').value;
    
    if (isNaN(fromValue)) {
        alert('Please enter a valid number');
        return;
    }
    
    let result;
    
    if (category === 'temperature') {
        result = convertTemperature(fromValue, fromUnit, toUnit);
    } else {
        const data = conversionData[category];
        // Convert to base unit, then to target unit
        const baseValue = fromValue * data.factors[fromUnit];
        result = baseValue / data.factors[toUnit];
    }
    
    // Round to 6 decimal places
    result = Math.round(result * 1000000) / 1000000;
    
    document.getElementById('to-value').value = result;
    
    const resultDiv = document.getElementById('result');
    document.getElementById('conversion-result').textContent = 
        `${fromValue} ${fromUnit} = ${result} ${toUnit}`;
    resultDiv.style.display = 'block';
}

function convertTemperature(value, from, to) {
    // Convert to Celsius first
    let celsius;
    if (from === 'Celsius') {
        celsius = value;
    } else if (from === 'Fahrenheit') {
        celsius = (value - 32) * 5/9;
    } else if (from === 'Kelvin') {
        celsius = value - 273.15;
    }
    
    // Convert from Celsius to target
    if (to === 'Celsius') {
        return celsius;
    } else if (to === 'Fahrenheit') {
        return (celsius * 9/5) + 32;
    } else if (to === 'Kelvin') {
        return celsius + 273.15;
    }
}

function swapUnits() {
    const fromUnit = document.getElementById('from-unit');
    const toUnit = document.getElementById('to-unit');
    
    const temp = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = temp;
    
    // If there's a value, convert it
    if (document.getElementById('from-value').value) {
        convert();
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateUnits();
});

// Allow Enter key to trigger conversion
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        convert();
    }
});
