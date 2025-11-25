document.addEventListener(
'DOMContentLoaded', () => 
{
    // Get references to all necessary elements
    const inputValue =
document.getElementById('inputValue');
    const conversionType =
document.getElementById('conversionType');
    const convertBtn =
document.getElementById('convertBtn');
    const resultBox =
document.getElementById('resultBox');


// Attach the main function to the button click event
convertBtn.addEventListener('click', convert);


// Main conversion logic function
function convert() {
    // 1. Get the value and conversion type

    const value = parseFloat(inputValue.value);
    const type = conversionType.value;
    let result, message;


// 2. Validata input
    if (isNaN(value) || value === null || value === undefined) {
        resultBox.textContent = "Please enter a valid numerical value.";
        resultBox.style.borderColor = '#dc3545';
        resultBox.style.backgroundColor = '#f8d7da';
        resultBox.style.color = '#721c24';
        return;
}

    // 3. Perform conversion based on selection
    switch (type) {
        case "km_to_miles":
            result = value * 0.621371;
            message = '${value} km is equal to ${result.toFixed(3)} miles';
            break;
        case "miles_to_km":
            result = value / 0.621371;
            message = '${value} miles is equal to ${result.toFixed(3)} km';
            break;
        case "c_to_f":
            result = (value * 9/5) + 32;
            message = '${value}℃ is equal to ${result.toFixed(2)} ℉';
            break;
        case "f_to_c":
            result = (value - 32) * 5/9 
            message = '${value}℉ is equal to ${result.toFixed(2)} ℃';
            break;
        case "kg_to_lbs":
            result = value * 2.20462;
            message = '${value} kg is equal to ${result.toFixed(3)} lbs';
            break;
        case "lbs_to_kg":
            result = value / 2.20462;
            message = '${value} lbs is equal to ${result.toFixed(3)} kg';
            break;
            default:
                message = "Conversion type not supported"
        }

        // 4. Display result and reset styles
        resultBox.textContent = message;
        resultBox.style.borderColor = '#28a745';
        resultBox.style.backgroundColor = '#e6f7ea';
        resultBox.style.color = '#155724'
    }
});