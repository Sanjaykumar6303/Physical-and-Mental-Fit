// BMI Calculator Functionality
document.addEventListener('DOMContentLoaded', function() {
    const bmiForm = document.getElementById('bmi-form');
    const resultDiv = document.getElementById('bmi-result');
    const categoryDiv = document.getElementById('bmi-category');

    if (bmiForm) {
        bmiForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const weight = parseFloat(document.getElementById('weight').value);
            const height = parseFloat(document.getElementById('height').value) * 0.3048; // Convert feet to meters

            if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
                alert('Please enter valid weight and height values.');
                return;
            }

            const bmi = (weight / (height * height)).toFixed(1);
            const category = getBMICategory(bmi);

            // Animate result display
            resultDiv.style.opacity = '0';
            resultDiv.textContent = `Your BMI: ${bmi}`;
            resultDiv.style.animation = 'fadeInUp 0.5s ease-out forwards';

            categoryDiv.style.opacity = '0';
            categoryDiv.textContent = `Category: ${category}`;
            categoryDiv.style.color = getCategoryColor(category);
            categoryDiv.style.animation = 'fadeInUp 0.5s ease-out 0.2s forwards';

            // Add result styling
            resultDiv.classList.add('bmi-result-display');
            categoryDiv.classList.add('bmi-category-display');
        });
    }

    function getBMICategory(bmi) {
        if (bmi < 18.5) return 'Underweight';
        if (bmi < 25) return 'Normal weight';
        if (bmi < 30) return 'Overweight';
        return 'Obese';
    }

    function getCategoryColor(category) {
        switch (category) {
            case 'Underweight': return '#3b82f6';
            case 'Normal weight': return '#10b981';
            case 'Overweight': return '#f59e0b';
            case 'Obese': return '#ef4444';
            default: return '#6b7280';
        }
    }
});
