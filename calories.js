let selectedGender = 'male';
let selectedActivity = 1.375;
let selectedGoal = 'maintain';

function selectGender(gender) {
    selectedGender = gender;
    document.getElementById('gender-male').classList.toggle('selected', gender === 'male');
    document.getElementById('gender-female').classList.toggle('selected', gender === 'female');
}

function selectActivity(element) {
    document.querySelectorAll('.activity-option').forEach(el => el.classList.remove('selected'));
    element.classList.add('selected');
    selectedActivity = parseFloat(element.dataset.value);
}

function selectGoal(goal) {
    selectedGoal = goal;
    document.getElementById('goal-lose').classList.toggle('selected', goal === 'lose');
    document.getElementById('goal-maintain').classList.toggle('selected', goal === 'maintain');
    document.getElementById('goal-gain').classList.toggle('selected', goal === 'gain');
}

function calculateCalories() {
    const age = parseFloat(document.getElementById('cal-age').value);
    const weight = parseFloat(document.getElementById('cal-weight').value);
    const height = parseFloat(document.getElementById('cal-height').value);

    if (isNaN(age) || isNaN(weight) || isNaN(height) || age <= 0 || weight <= 0 || height <= 0) {
        alert('Please enter valid values for all fields');
        return;
    }

    // Mifflin-St Jeor Equation
    let bmr;
    if (selectedGender === 'male') {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    const tdee = Math.round(bmr * selectedActivity);

    let target = tdee;
    let weeklyChange = 0;

    if (selectedGoal === 'lose') {
        target = tdee - 500;
        weeklyChange = -3500;
    } else if (selectedGoal === 'gain') {
        target = tdee + 500;
        weeklyChange = 3500;
    }

    document.getElementById('bmr-value').textContent = Math.round(bmr);
    document.getElementById('tdee-value').textContent = tdee;
    document.getElementById('target-value').textContent = Math.round(target);
    document.getElementById('weekly-value').textContent = weeklyChange >= 0 ? '+' + weeklyChange : weeklyChange;

    document.getElementById('result').style.display = 'block';
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calculateCalories();
    }
});
