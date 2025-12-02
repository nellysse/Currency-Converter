var amountInput = document.getElementById('amount');
var fromCurrency = document.getElementById('fromCurrency');
var toCurrency = document.getElementById('toCurrency');
var convertBtn = document.getElementById('convertBtn');
var swapBtn = document.getElementById('swapBtn');
var resultDiv = document.getElementById('result'); 
var resultAmount = document.getElementById('resultAmount');
var resultText = document.getElementById('resultText');
var loading = document.getElementById('loading');
var errorDiv = document.getElementById('error');

convertBtn.addEventListener('click', convertCurrency);
swapBtn.addEventListener('click', swapCurrencies);
amountInput.addEventListener('keypress', handleEnterKey);

function swapCurrencies() {
    let temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    
    convertCurrency();
}

function handleEnterKey(e) {
    if (e.key === 'Enter') {
        convertCurrency();
    }
}

async function convertCurrency() {
    let amount = parseFloat(amountInput.value);
    let from = fromCurrency.value;
    let to = toCurrency.value;

    if (!amount || amount <= 0) {
        showError('Введите сумму, пожалуйста.');
        return;
    }
    
    resultDiv.classList.remove('show');
    errorDiv.style.display = 'none';
    loading.style.display = 'block';

    try {
        let rate = await getExchangeRate(from, to);
        let convertedAmount = (amount * rate).toFixed(2);
        
        resultAmount.textContent = convertedAmount + ' ' + to;
        resultText.textContent = amount + ' ' + from + ' = ' + convertedAmount + ' ' + to;
        
        resultDiv.classList.add('show');
        loading.style.display = 'none';

    } catch (error) {
        loading.style.display = 'none';
        showError('we have some troubles. Try again later.');
        console.error('Convert error', error);
    }
}

async function getExchangeRate(from, to) {
    let response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    
    if (!response.ok) {
        throw new Error(' Oops API ERROR');
    }

    let data = await response.json();
    
    return data.rates[to];
}
function showError(message) {
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 3000);
}
convertCurrency();