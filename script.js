let billAmount = document.getElementById("billAmount");
let percentageTip = document.getElementById("percentageTip");
let tipAmount = document.getElementById("tipAmount");
let totalAmount = document.getElementById("totalAmount");
let errorMessage1 = document.getElementById("errorMessage")

function calculateTip() {
    if (billAmount.value === "" || percentageTip.value === "") {
        errorMessage1.textContent = "Please Enter a Valid Input"
    } else {
        let bill = parseInt(billAmount.value);
        let percentageTip1 = parseInt(percentageTip.value);
        let calculatedTip = (percentageTip1 / 100) * bill;
        let calculatedTotal = bill + percentageTip1;
        tipAmount.value = calculatedTip;
        totalAmount.value = calculatedTotal;
    }
}