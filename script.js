const amount = document.getElementById("amount");
const from = document.getElementById("from");
const to = document.getElementById("to");
const convertBtn = document.getElementById("convert");
const result = document.getElementById("result");
convertBtn.addEventListener("click", async function(){
    const amountValue = amount.value;
    const fromCurrency = from.value;
    const toCurrency = to.value;
    const url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;
    const response = await fetch(url);
    const data = await response.json();
    const rate = data.rates[toCurrency];
    const convertedAmount = amountValue * rate;
    result.innerText = `${amountValue} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
});

