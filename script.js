const celsiusInput = document.getElementById('celsius');
const fahrenheitInput = document.getElementById('fahrenheit');
const kelvinInput = document.getElementById('kelvin');

// Helper function to format numbers to max 4 decimal places without trailing zeros
function formatResult(num) {
    return parseFloat(num.toFixed(4));
}

// Real-time conversion logic
function convertTemperatures(e) {
    const inputId = e.target.id;
    const val = parseFloat(e.target.value);

    // Clear all fields if input is empty or NaN
    if (isNaN(val)) {
        celsiusInput.value = '';
        fahrenheitInput.value = '';
        kelvinInput.value = '';
        return;
    }

    if (inputId === 'celsius') {
        fahrenheitInput.value = formatResult((val * 9/5) + 32);
        kelvinInput.value = formatResult(val + 273.15);
    } 
    else if (inputId === 'fahrenheit') {
        const cel = (val - 32) * 5/9;
        celsiusInput.value = formatResult(cel);
        kelvinInput.value = formatResult(cel + 273.15);
    } 
    else if (inputId === 'kelvin') {
        const cel = val - 273.15;
        celsiusInput.value = formatResult(cel);
        fahrenheitInput.value = formatResult((cel * 9/5) + 32);
    }
}

// Attach listeners to all inputs for universal bidirectional utility
celsiusInput.addEventListener('input', convertTemperatures);
fahrenheitInput.addEventListener('input', convertTemperatures);
kelvinInput.addEventListener('input', convertTemperatures);
